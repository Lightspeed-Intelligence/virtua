import {
  getCurrentDocument,
  getCurrentWindow,
  isIOSWebKit,
} from "./environment.js";
import {
  ACTION_SCROLL,
  type VirtualStore,
  ACTION_SCROLL_END,
  ACTION_START_OFFSET_CHANGE,
  ACTION_MANUAL_SCROLL,
  ACTION_BEFORE_MANUAL_SMOOTH_SCROLL,
  ACTION_CANCEL_MANUAL,
  ACTION_USER_SCROLL,
  ACTION_SYNC_OFFSET,
  ACTION_PIN,
  UPDATE_SIZE_EVENT,
} from "./store.js";
import { abs, cancelTimeout, max, microtask, timeout } from "./utils.js";

/**
 * @internal
 */
export const createResizeObserver = (cb: ResizeObserverCallback) => {
  let ro: ResizeObserver | undefined;

  return {
    _observe(e: HTMLElement) {
      // Initialize ResizeObserver lazily for SSR
      // https://www.w3.org/TR/resize-observer/#intro
      (
        ro ||
        // https://bugs.chromium.org/p/chromium/issues/detail?id=1491739
        (ro = new (getCurrentWindow(getCurrentDocument(e)).ResizeObserver)(cb))
      ).observe(e);
    },
    _unobserve(e: HTMLElement) {
      ro!.unobserve(e);
    },
    _dispose() {
      ro && ro.disconnect();
    },
  };
};

// With deferOnGesture, a touch that reports no touch event for this long is assumed to be lost.
// The end of a touch is also caught on its target now, so this is only a last resort: a write under a resting finger is reverted in iOS WebKit.
const STALE_TOUCH_MS = 3000;
// Scroll events within this time after a wheel, a touch, a scrollbar drag or a scroll key belong to the user's scroll
const USER_INPUT_MS = 1000;
// Scroll events with no user input within this time after the window or the visual viewport resized
// (a soft keyboard, the URL bar, a rotation) are the browser moving or clamping the offset for the new layout
const LAYOUT_SCROLL_MS = 1000;
const SCROLL_KEYS = [
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Home",
  "End",
  " ",
];

/**
 * @internal
 */
export const createScrollObserver = (
  store: VirtualStore,
  viewport: HTMLElement | Window,
  scroller: HTMLElement,
  isHorizontal: boolean,
  isRtl: boolean,
  onMomentumJump?: (() => void) | null,
  getStartOffset?: () => number,
) => {
  let lastScrollTime = 0;
  let lastTouchTime = 0;
  let lastInputTime = 0;
  let lastLayoutTime = -LAYOUT_SCROLL_MS;
  let pointerDown = false;
  let wheeling = false;
  let touching = false;
  let justTouchEnded = false;
  let stillMomentumScrolling = false;
  let cancelScroll: (() => void) | undefined;
  // The offset our own last write is expected to land on, to tell its scroll event from others
  let expectedOffset: number | undefined;
  let lastOffset = 0;
  // The offset went past the end with no finger on it (the bounce at the end in iOS WebKit), until the scroll ends
  let bouncingAtEnd = false;
  // The offset a smooth scrollToEnd runs to
  let smoothEndTarget: number | undefined;

  let scrollEndTimer: ReturnType<typeof timeout> | undefined;
  let scrollEndFrame = 0;
  let quietFrames = 0;
  let scrollEndPending = false;

  const opts = store._opts;
  opts._isTouching = () => touching;
  const doc = scroller.ownerDocument;
  const win = doc && doc.defaultView;

  const now = Date.now;
  const scrollOffsetKey = isHorizontal ? "scrollLeft" : "scrollTop";
  const scrollToKey = isHorizontal ? "left" : "top";

  const diag = (type: string, data: Record<string, unknown> = {}) => {
    opts._diag && opts._diag(type, data);
  };

  /**
   * scrollTop/scrollLeft can be negative value under certain styles.
   * - direction: rtl https://github.com/othree/jquery.rtl-scroll-type
   * - writing-mode   https://people.igalia.com/fwang/scrollable-elements-in-non-default-writing-modes/
   * - flex-direction: column-reverse/row-reverse
   *
   * top/left bottom/right
   * 0        100          spec compliant bottom/right overflow, or possibly top/left overflow in Chrome earlier than v85
   * -100     0            spec compliant top/left overflow
   * https://drafts.csswg.org/cssom-view/#scroll-an-element
   */
  const normalizeScrollOffset = (offset: number): number => {
    return isRtl ? -offset : offset;
  };

  const getScrollOffset = () =>
    normalizeScrollOffset(scroller[scrollOffsetKey]);

  // The end of the scrollable area, including the content around the virtualizer
  const getMaxScrollOffset = () =>
    max(
      0,
      isHorizontal
        ? scroller.scrollWidth - scroller.clientWidth
        : scroller.scrollHeight - scroller.clientHeight,
    );

  const isAtEnd = () =>
    getMaxScrollOffset() - getScrollOffset() <= opts._followThreshold + 1;

  // The given offset will be clamped by browser
  // https://drafts.csswg.org/cssom-view/#dom-element-scrolltop
  const scrollTo = (offset: number, smooth?: boolean) => {
    scroller.scrollTo({
      [scrollToKey]: normalizeScrollOffset(offset),
      behavior: smooth ? "smooth" : "instant",
    });
  };

  // Our write moves the reference of the next scroll's direction, even if its event is coalesced with a scroll by the user
  const afterWrite = (from: number) => {
    const to = getScrollOffset();
    lastOffset = to;
    // A write that did not move the position dispatches no scroll event
    expectedOffset = abs(to - from) < 1 ? undefined : to;
    store.$update(ACTION_SYNC_OFFSET, to);
    if (store.$isShifting() && !scrollEndPending) {
      // Shifting ends at scroll end, and the scroll event of our write (if any) neither starts nor extends a scroll.
      // Without this, a shift applied while nobody scrolls would last until the next scroll, keeping every resize as a jump.
      scheduleScrollEnd();
    }
  };

  const isTouchStale = () =>
    opts._deferOnGesture && touching && now() - lastTouchTime > STALE_TOUCH_MS;

  const cancelScrollEnd = () => {
    cancelTimeout(scrollEndTimer);
    win && win.cancelAnimationFrame(scrollEndFrame);
  };

  // Debounce scroll end detection
  const onScrollEnd = () => {
    if (wheeling || (touching && !isTouchStale())) {
      wheeling = false;

      // Wait while wheeling or touching
      diag("scroll_end_rearm", { touching });
      scheduleScrollEnd();
      return;
    }
    if (touching) {
      // The end of this touch was lost
      touching = false;
      diag("stale_touch");
    }
    if (opts._deferOnGesture && quietFrames < 2 && win && !doc.hidden) {
      // Scroll events are dispatched in the rendering update, before its animation frame callbacks.
      // https://html.spec.whatwg.org/multipage/webappapis.html#update-the-rendering
      // While the main thread is busy, a scroll running off the main thread (e.g. momentum scrolling in iOS) goes on and its events wait,
      // so the timer may fire in the middle of the scroll, before them.
      // https://github.com/inokawa/virtua/pull/1067
      quietFrames++;
      scrollEndFrame = win.requestAnimationFrame(onScrollEnd);
      return;
    }

    justTouchEnded = bouncingAtEnd = scrollEndPending = false;
    smoothEndTarget = undefined;
    const wasUserScrolling = store.$isUserScrolling();

    store.$update(ACTION_SCROLL_END);

    if (wasUserScrolling) {
      diag("gesture_end");
    }
    if (opts._followEnd && !store.$isFollowing() && isAtEnd()) {
      store._setFollowing(true, "end");
    }
  };
  const scheduleScrollEnd = (delay = opts._scrollEndDelay) => {
    cancelScrollEnd();
    quietFrames = 0;
    scrollEndPending = true;
    scrollEndTimer = timeout(onScrollEnd, delay);
  };

  const markUserScroll = () => {
    if (!store.$isUserScrolling()) {
      diag("gesture_start");
    }
    store.$update(ACTION_USER_SCROLL);
  };

  // The user takes over an imperative scroll
  const cancelManualScroll = () => {
    smoothEndTarget = undefined;
    if (cancelScroll) {
      cancelScroll();
    }
    if (store.$isManualScrolling()) {
      diag("manual_cancel");
      store.$update(ACTION_CANCEL_MANUAL);
    }
  };

  const onScroll = () => {
    lastScrollTime = now();
    const offset = getScrollOffset();
    const delta = offset - lastOffset;
    lastOffset = offset;

    // The scroll event of our own write
    const isEcho = expectedOffset != null && abs(offset - expectedOffset) < 1;
    expectedOffset = undefined;
    if (isEcho) {
      // The store has taken the offset at the write. It neither starts nor extends a scroll.
      diag("echo", { offset });
      if (store.$isUserScrolling()) {
        scheduleScrollEnd();
      }
      return;
    }

    if (justTouchEnded) {
      stillMomentumScrolling = true;
    }

    const hasUserInput =
      touching ||
      justTouchEnded ||
      wheeling ||
      pointerDown ||
      lastScrollTime - lastInputTime < USER_INPUT_MS;
    // The browser moved or clamped the offset for a new layout. In Android Chrome, opening the soft keyboard from an input
    // outside the list resizes the window and moves the list up by a few pixels, with no input on it.
    const isLayoutScroll =
      !hasUserInput && lastScrollTime - lastLayoutTime < LAYOUT_SCROLL_MS;
    const isUserGesture =
      hasUserInput ||
      // A drag that starts on an iframe (another document) reports no input here, but its momentum is stopped by a write all the same.
      // So in iOS WebKit, a native scroll we did not write is taken as the user's, unless it is the browser clamping the offset at the end.
      // Positions should be written through the handle, which is not taken for the user's.
      (opts._deferOnGesture &&
        isIOSWebKit() &&
        !isLayoutScroll &&
        !store.$isManualScrolling() &&
        getMaxScrollOffset() - offset > 1);

    if (opts._deferOnGesture && isUserGesture) {
      markUserScroll();
    }

    // Decide following before the store renders the range for this offset
    let repin = false;
    if (opts._followEnd && !store.$isManualScrolling()) {
      if (!touching && offset > getMaxScrollOffset()) {
        bouncingAtEnd = true;
      }
      if (isAtEnd()) {
        if (!store.$isFollowing()) {
          store._setFollowing(true, "end");
        }
      } else if (
        delta < 0 &&
        store.$isFollowing() &&
        // Coming back from past the end is not a scroll up, even if the end has grown past the offset meanwhile
        !bouncingAtEnd
      ) {
        if (isLayoutScroll) {
          // Nobody scrolled up: keep following and pin the end again
          repin = true;
        } else {
          store._setFollowing(false, isUserGesture ? "gesture" : "native");
        }
      }
    }

    if (getStartOffset) {
      store.$update(ACTION_START_OFFSET_CHANGE, getStartOffset());
    }
    store.$update(ACTION_SCROLL, offset);
    if (repin) {
      store.$update(ACTION_PIN);
    }

    if (
      (smoothEndTarget != null &&
        store.$isManualScrolling() &&
        offset >= smoothEndTarget - 1) ||
      (opts._deferOnGesture &&
        !touching &&
        !wheeling &&
        store.$isUserScrolling() &&
        ((store.$isFollowing() &&
          (bouncingAtEnd || getMaxScrollOffset() - offset <= 1)) ||
          // Back at the start after the bounce, the items prepended meanwhile wait drawn above the viewport,
          // where they cannot be scrolled to until the scroll ends. Not while the offset is still past the start:
          // a write there would stop the bounce.
          (offset >= 0 && offset < 1)))
    ) {
      // A smooth scrollToEnd arrived, or a user scroll reached an edge with no finger on it: no momentum is left to break, only the bounce.
      // Wait for the quiet frames only, not to keep the end that grows meanwhile unpinned, or the items above unreachable, for the whole delay.
      scheduleScrollEnd(0);
    } else {
      scheduleScrollEnd();
    }
  };

  // Infer scroll state also from wheel events
  // Sometimes scroll events do not fire when frame dropped even if the visual have been already scrolled
  const onWheel = ((e: WheelEvent) => {
    if (e.ctrlKey) {
      // Probably a pinch-to-zoom gesture
      return;
    }
    cancelManualScroll();
    lastInputTime = now();
    bouncingAtEnd = false;

    if (
      wheeling ||
      // Scroll start should be detected with scroll event
      !store.$isScrolling()
    ) {
      return;
    }

    const timeDelta = now() - lastScrollTime;
    if (
      // Check if wheel event occurs some time after scrolling
      150 > timeDelta &&
      50 < timeDelta &&
      // Get delta before checking deltaMode for firefox behavior
      // https://github.com/w3c/uievents/issues/181#issuecomment-392648065
      // https://bugzilla.mozilla.org/show_bug.cgi?id=1392460#c34
      (isHorizontal ? e.deltaX : e.deltaY)
    ) {
      wheeling = true;
    }
  }) as (e: Event) => void; // FIXME type error. why only here?

  const onTouchEnd = (e?: Event) => {
    lastTouchTime = lastInputTime = now();
    const rest = e ? (e as TouchEvent).touches : undefined;
    if (rest && rest.length) {
      // Other fingers are still on the screen
      return;
    }
    if (!touching) return;
    touching = false;
    if (isIOSWebKit()) {
      justTouchEnded = true;
    }
    if (opts._deferOnGesture) {
      if (store.$isUserScrolling()) {
        // Jumps and pins deferred during the drag are applied at scroll end, after its momentum
        scheduleScrollEnd();
      } else {
        // A tap does not scroll: apply what waited for the finger now
        justTouchEnded = false;
        store.$update(ACTION_PIN);
      }
    }
  };
  const onTouchStart = (e: Event) => {
    touching = true;
    lastTouchTime = now();
    justTouchEnded = stillMomentumScrolling = bouncingAtEnd = false;
    cancelManualScroll();

    // A touch event is dispatched to the node where the touch started, even after the node is removed from the document.
    // Then touchend never bubbles up to the viewport, and the touch would look endless.
    // https://developer.mozilla.org/en-US/docs/Web/API/Touch/target
    const target = e.target;
    if (target && target !== viewport && (target as Node).addEventListener) {
      const onTargetEnd = (end: Event) => {
        target.removeEventListener("touchend", onTargetEnd);
        target.removeEventListener("touchcancel", onTargetEnd);
        onTouchEnd(end);
      };
      target.addEventListener("touchend", onTargetEnd, { passive: true });
      target.addEventListener("touchcancel", onTargetEnd, { passive: true });
    }
  };
  const onTouchMove = () => {
    lastTouchTime = now();
    if (opts._deferOnGesture) {
      markUserScroll();
    }
  };
  const onHide = () => {
    if (doc.hidden !== false) {
      touching = wheeling = pointerDown = false;
    }
  };
  // A drag of the scrollbar. A touch is followed by the touch events, and its pan ends with pointercancel, not pointerup.
  const onPointerDown = (e: Event) => {
    if (e.target === viewport && (e as PointerEvent).pointerType !== "touch") {
      pointerDown = true;
      cancelManualScroll();
    }
  };
  const onPointerUp = () => {
    if (pointerDown) {
      pointerDown = false;
      lastInputTime = now();
    }
  };
  const onKeyDown = (e: Event) => {
    if (SCROLL_KEYS.includes((e as KeyboardEvent).key)) {
      lastInputTime = now();
    }
  };
  const onLayoutResize = () => {
    lastLayoutTime = now();
  };
  const visualViewport = win && win.visualViewport;

  viewport.addEventListener("scroll", onScroll);
  viewport.addEventListener("wheel", onWheel, { passive: true });
  viewport.addEventListener("touchstart", onTouchStart, { passive: true });
  viewport.addEventListener("touchmove", onTouchMove, { passive: true });
  viewport.addEventListener("touchend", onTouchEnd, { passive: true });
  // https://github.com/inokawa/virtua/pull/1026
  viewport.addEventListener("touchcancel", onTouchEnd, { passive: true });
  viewport.addEventListener("pointerdown", onPointerDown, { passive: true });
  viewport.addEventListener("keydown", onKeyDown, { passive: true });
  if (win) {
    win.addEventListener("pagehide", onHide);
    win.addEventListener("pointerup", onPointerUp, { passive: true });
    win.addEventListener("pointercancel", onPointerUp, { passive: true });
    win.addEventListener("resize", onLayoutResize, { passive: true });
    doc.addEventListener("visibilitychange", onHide);
  }
  if (visualViewport) {
    visualViewport.addEventListener("resize", onLayoutResize, {
      passive: true,
    });
  }

  lastOffset = getScrollOffset();

  return {
    _sync: onScroll,
    _dispose: () => {
      opts._isTouching = undefined;
      viewport.removeEventListener("scroll", onScroll);
      viewport.removeEventListener("wheel", onWheel);
      viewport.removeEventListener("touchstart", onTouchStart);
      viewport.removeEventListener("touchmove", onTouchMove);
      viewport.removeEventListener("touchend", onTouchEnd);
      viewport.removeEventListener("touchcancel", onTouchEnd);
      viewport.removeEventListener("pointerdown", onPointerDown);
      viewport.removeEventListener("keydown", onKeyDown);
      if (win) {
        win.removeEventListener("pagehide", onHide);
        win.removeEventListener("pointerup", onPointerUp);
        win.removeEventListener("pointercancel", onPointerUp);
        win.removeEventListener("resize", onLayoutResize);
        doc.removeEventListener("visibilitychange", onHide);
      }
      if (visualViewport) {
        visualViewport.removeEventListener("resize", onLayoutResize);
      }
      cancelScrollEnd();
    },
    _fixScrollJump: () => {
      const [jump, shift, pin] = store._flushJump();

      if (pin) {
        const from = getScrollOffset();
        const to = getMaxScrollOffset();
        if (abs(to - from) >= 1) {
          scrollTo(to);
          diag("pin", { from, to });
        }
        afterWrite(from);
        return;
      }
      if (!jump) return;

      if (stillMomentumScrolling && onMomentumJump) {
        diag("momentum_hack", { jump });
        onMomentumJump();
      }
      stillMomentumScrolling = false;

      const from = store.$getScrollOffset();
      const to = from + jump;
      const end =
        store.$getStartSpacerSize() +
        store.$getTotalSize() -
        store.$getViewportSize();
      const before = getScrollOffset();
      if (to <= 0 || to >= end || from >= end) {
        // Use absolute position at the edges not to exceed scrollable bounds
        // https://github.com/inokawa/virtua/discussions/475
        // https://github.com/inokawa/virtua/issues/983
        scrollTo(to);
      } else {
        // Use relative position not to overwrite concurrent scrolling
        // https://github.com/inokawa/virtua/issues/898
        scroller.scrollBy({
          [scrollToKey]: normalizeScrollOffset(jump),
          behavior: "instant",
        });
      }
      diag("flush", { jump, from, to });
      if (opts._deferOnGesture) {
        afterWrite(before);
      } else {
        lastOffset = getScrollOffset();
      }

      if (shift) {
        // https://github.com/inokawa/virtua/issues/357
        cancelScroll && cancelScroll();

        if (
          // With deferOnGesture, the store has already taken the offset of this write. A scroll dispatched here would only
          // set a direction, leaving the list scrolling with no scroll event to end it.
          !opts._deferOnGesture &&
          store.$getViewportSize() > store.$getTotalSize()
        ) {
          // In this case applying jump may not cause scroll.
          // Current logic expects scroll event occurs after applying jump so we dispatch it manually.
          store.$update(ACTION_SCROLL, getScrollOffset());
        }
      }
    },
    _isAtEnd: isAtEnd,
    // Starts following the end. Without smooth, the end is pinned in the next render.
    _scrollToEnd: (smooth?: boolean) => {
      cancelManualScroll();
      store._setFollowing(true, "api");
      const from = getScrollOffset();
      const to = getMaxScrollOffset();
      if (smooth && abs(to - from) >= 1) {
        // The DOM already supplies the end offset. Only scrollToIndex needs to mount and measure its destination.
        store.$update(ACTION_MANUAL_SCROLL);
        smoothEndTarget = to;
        scrollTo(to, true);
        // Smooth scrolling ends with a scroll end, which pins the end where it is by then
        scheduleScrollEnd();
      } else {
        store.$update(ACTION_PIN);
      }
    },
    _scroll: (getTargetOffset: () => number, smooth?: boolean) => {
      smoothEndTarget = undefined;
      if (cancelScroll) {
        // Cancel waiting scrollTo
        cancelScroll();
      }
      if (opts._followEnd) {
        // Scrolling to a position stops following the end. It starts again if the scroll ends at the end.
        store._setFollowing(false, "api");
      }

      let stopped: boolean | undefined;
      let timerId: ReturnType<typeof timeout> | undefined;
      let unsubscribe: (() => void) | undefined;

      // Stopping is kept as a state, not delivered as an event, so it can never be missed by a race with measurement
      // https://github.com/inokawa/virtua/issues/715
      const stop: () => void = (cancelScroll = () => {
        stopped = true;
        cancelTimeout(timerId);
        unsubscribe && unsubscribe();
        // Not to cancel a finished scroll again by a later touch or wheel
        if (cancelScroll === stop) {
          cancelScroll = undefined;
        }
      });

      // The scroll destination is not fixed until the items on the way are measured and the timing is not predictable
      const onMeasured = () => {
        if (stopped) {
          return;
        }

        // Resize event may not happen when the window/tab is not visible, or during browser back in Safari.
        // We have to wait for the initial measurement to avoid failing imperative scroll on mount.
        // https://github.com/inokawa/virtua/issues/450
        if (store.$getViewportSize()) {
          // Stop when items around scroll destination completely measured
          cancelTimeout(timerId);
          timerId = timeout(stop, 150);
        }

        if (smooth) {
          // Smooth scrolling can be started only once, so wait for all the items on the way to be measured.
          for (let [i, end] = store.$getRange(0); i <= end; i++) {
            if (store.$isUnmeasuredItem(i)) {
              return;
            }
          }
          stop();
        }

        store.$update(ACTION_MANUAL_SCROLL);
        const target = getTargetOffset();
        diag("manual_scroll", { to: target, smooth: !!smooth });
        scrollTo(target, smooth);
      };

      const start = () => {
        if (stopped) {
          return;
        }
        // Batch the measurements in the same task to scroll only once
        let queued: boolean | undefined;
        unsubscribe = store.$subscribe(UPDATE_SIZE_EVENT, () => {
          if (queued) {
            return;
          }
          queued = true;
          microtask(() => {
            queued = false;
            onMeasured();
          });
        });
        onMeasured();
      };

      if (smooth) {
        store.$update(ACTION_BEFORE_MANUAL_SMOOTH_SCROLL, getTargetOffset());
      }
      start();
    },
  };
};

/**
 * @internal
 */
export type ScrollObserver = ReturnType<typeof createScrollObserver>;
