import { isIOSWebKit } from "./environment.js";
import type { Layout } from "./layouts/types.js";
import type { ItemResize, ItemsRange } from "./types.js";
import { abs, max, min, NULL } from "./utils.js";

const MAX_INT_32 = 0x7fffffff;

const SCROLL_IDLE = 0;
const SCROLL_DOWN = 1;
const SCROLL_UP = 2;
type ScrollDirection =
  typeof SCROLL_IDLE | typeof SCROLL_DOWN | typeof SCROLL_UP;

const SCROLL_BY_NATIVE = 0;
const SCROLL_BY_MANUAL_SCROLL = 1;
const SCROLL_BY_SHIFT = 2;
type ScrollMode =
  | typeof SCROLL_BY_NATIVE
  | typeof SCROLL_BY_MANUAL_SCROLL
  | typeof SCROLL_BY_SHIFT;

/** @internal */
export const ACTION_SCROLL = 1;
/** @internal */
export const ACTION_SCROLL_END = 2;
/** @internal */
export const ACTION_ITEM_RESIZE = 3;
/** @internal */
export const ACTION_VIEWPORT_RESIZE = 4;
/** @internal */
export const ACTION_ITEMS_LENGTH_CHANGE = 5;
/** @internal */
export const ACTION_START_OFFSET_CHANGE = 6;
/** @internal */
export const ACTION_MANUAL_SCROLL = 7;
/** @internal */
export const ACTION_BEFORE_MANUAL_SMOOTH_SCROLL = 8;
/** @internal */
export const ACTION_RELAYOUT = 9;
/** @internal */
export const ACTION_CANCEL_MANUAL = 10;
/** @internal */
export const ACTION_USER_SCROLL = 11;
/** @internal */
export const ACTION_PIN = 12;
/** @internal */
export const ACTION_START_MARGIN_CHANGE = 13;
/** @internal */
export const ACTION_SYNC_OFFSET = 14;

type Actions =
  | [type: typeof ACTION_SCROLL, offset: number]
  | [type: typeof ACTION_SCROLL_END, dummy?: void]
  | [type: typeof ACTION_ITEM_RESIZE, entries: ItemResize[]]
  | [type: typeof ACTION_VIEWPORT_RESIZE, size: number]
  | [
      type: typeof ACTION_ITEMS_LENGTH_CHANGE,
      arg: [length: number, isShift?: boolean | undefined],
    ]
  | [type: typeof ACTION_START_OFFSET_CHANGE, offset: number]
  | [type: typeof ACTION_MANUAL_SCROLL, dummy?: void]
  | [type: typeof ACTION_BEFORE_MANUAL_SMOOTH_SCROLL, offset: number]
  | [type: typeof ACTION_RELAYOUT, jump: number | undefined]
  | [type: typeof ACTION_CANCEL_MANUAL, dummy?: void]
  | [type: typeof ACTION_USER_SCROLL, dummy?: void]
  | [type: typeof ACTION_PIN, dummy?: void]
  | [type: typeof ACTION_START_MARGIN_CHANGE, offset: number]
  | [type: typeof ACTION_SYNC_OFFSET, offset: number];

/**
 * Why following the end was turned on or off.
 * - `gesture`: the user scrolled away from the end
 * - `native`: something else scrolled away from the end (e.g. keyboard, scrollbar, a script writing the offset)
 * - `end`: a scroll reached the end
 * - `api`: an imperative scroll or a prop change
 */
export type FollowEndReason = "gesture" | "native" | "end" | "api";

/** @internal */
export type StoreOptions = {
  /** Defer jumps in iOS WebKit only while the user is scrolling, instead of while any scroll is going on. */
  _deferOnGesture: boolean;
  /** Keep the end of the list at the end of the viewport while following. */
  _followEnd: boolean;
  /** Distance from the end in pixels that still counts as being at the end. */
  _followThreshold: number;
  /** Time in milliseconds without scroll events before the scroll is considered ended. */
  _scrollEndDelay: number;
  /** The scroll observer holds the pin while a finger rests on the viewport. */
  _isTouching?: () => boolean;
  _onFollow: ((on: boolean, reason: FollowEndReason) => void) | null;
  _diag: ((type: string, data: Record<string, unknown>) => void) | null;
};

/** @internal */
export const UPDATE_VIRTUAL_STATE = 0b0001;
/** @internal */
export const UPDATE_SIZE_EVENT = 0b0010;
/** @internal */
export const UPDATE_SCROLL_EVENT = 0b0100;
/** @internal */
export const UPDATE_SCROLL_END_EVENT = 0b1000;

/**
 * @internal
 */
export const getScrollSize = (store: VirtualStore): number => {
  return max(store.$getTotalSize(), store.$getViewportSize());
};

type Subscriber = (sync?: boolean) => void;

/** @internal */
export type StateVersion =
  number & {}; /* hack for typescript to pretend as not falsy */

/**
 * @internal
 */
export type VirtualStore = {
  $dispose(): void;
  $getStateVersion(): StateVersion;
  $getRange(bufferSize?: number): ItemsRange;
  $isUnmeasuredItem(index: number): boolean;
  $getItemOffset(index: number): number;
  $getItemSize(index: number): number;
  $getItemsLength(): number;
  $getScrollOffset(): number;
  $getVisibleOffset(): number;
  $isScrolling(): boolean;
  $getViewportSize(): number;
  $getStartSpacerSize(): number;
  $getTotalSize(): number;
  $getPendingJump(): number;
  $isUserScrolling(): boolean;
  $isManualScrolling(): boolean;
  $isShifting(): boolean;
  $isFollowing(): boolean;
  _setFollowing(on: boolean, reason: FollowEndReason): void;
  _opts: StoreOptions;
  _flushJump(canPin?: boolean): [jump: number, shift: boolean, pin: boolean];
  $subscribe(target: number, cb: Subscriber): () => void;
  $update(...action: Actions): void;
};

/**
 * @internal
 */
export const createVirtualStore = (
  {
    $getRange: getRange,
    $getItemOffset: getOffset,
    $getItemSize: getItemSize,
    $isSizeEqual: isSizeEqual,
    $getTotalSize: getTotalSize,
    $getLength: getLength,
    $setLength: setLength,
    $isEstimating: isEstimating,
    $resize: resize,
  }: Layout,
  ssrCount: number = 0,
): VirtualStore => {
  let isSSR = !!ssrCount;
  let stateVersion: StateVersion = 1;
  let viewportSize = 0;
  let startSpacerSize = 0;
  let scrollOffset = 0;
  let jump = 0;
  let pendingJump = 0;
  let _flushedJump = 0;
  let _scrollDirection: ScrollDirection = SCROLL_IDLE;
  let _scrollMode: ScrollMode = SCROLL_BY_NATIVE;
  let _frozenRange: ItemsRange | null = NULL;
  let _prevRange: ItemsRange = [0, isSSR ? max(ssrCount - 1, 0) : -1];
  let _isViewportMeasured = false;
  let _userScrolling = false;
  let _following = false;
  let _pinRequested = false;

  const opts: StoreOptions = {
    _deferOnGesture: false,
    _followEnd: false,
    _followThreshold: 0,
    _scrollEndDelay: 150,
    _onFollow: NULL,
    _diag: NULL,
  };

  const subscribers = new Set<[number, Subscriber]>();
  const getRelativeScrollOffset = () => scrollOffset - startSpacerSize;
  const getVisibleOffset = () => getRelativeScrollOffset() + pendingJump + jump;
  const getItemOffset = (index: number): number => {
    return getOffset(index) - pendingJump;
  };

  const shouldKeep = (index: number): boolean => {
    if (
      // Keep distance from end during shifting
      _scrollMode === SCROLL_BY_SHIFT
    ) {
      return true;
    }
    if (_frozenRange && _scrollMode === SCROLL_BY_MANUAL_SCROLL) {
      // https://github.com/inokawa/virtua/issues/380
      // https://github.com/inokawa/virtua/issues/590
      // https://github.com/inokawa/virtua/issues/758
      return index < _frozenRange[0];
    }
    // Otherwise we should maintain visible position
    const start = getRelativeScrollOffset();
    const itemOffset = getItemOffset(index);
    const itemSize = getItemSize(index);
    return _scrollDirection !== SCROLL_DOWN && _scrollMode === SCROLL_BY_NATIVE
      ? // https://github.com/inokawa/virtua/issues/385
        // https://github.com/inokawa/virtua/discussions/865
        // https://github.com/inokawa/virtua/issues/893
        // Use "<=" instead of "<" here so the item whose bottom rests exactly on the viewport top (the row directly above an item anchored to the top) is compensated too.
        itemOffset + itemSize <= start
      : // https://github.com/inokawa/virtua/pull/868
        itemOffset < start && itemOffset + itemSize < start + viewportSize;
  };

  // In iOS WebKit browsers, updating scroll position will stop scrolling so it have to be deferred during scrolling.
  // With _deferOnGesture, only a scroll by the user (a touch, its momentum, a wheel) defers: a scroll written by the app is not stopped by a jump.
  const shouldDefer = () =>
    isIOSWebKit() &&
    (opts._deferOnGesture ? _userScrolling : _scrollDirection !== SCROLL_IDLE);

  const isFollowing = () => opts._followEnd && _following;

  const willPin = () =>
    _pinRequested &&
    isFollowing() &&
    !opts._isTouching?.() &&
    !shouldDefer() &&
    _scrollMode !== SCROLL_BY_MANUAL_SCROLL;

  const requestPin = () => {
    if (isFollowing()) {
      _pinRequested = true;
    }
  };

  const applyJump = (j: number) => {
    if (j) {
      if (
        shouldDefer() ||
        // A resize correction would interrupt a smooth scroll. scrollToIndex measures a frozen range;
        // scrollToEnd keeps the viewport virtualized and pins the measured end after the animation.
        (_scrollMode === SCROLL_BY_MANUAL_SCROLL &&
          (_frozenRange || isFollowing()))
      ) {
        pendingJump += j;
        opts._diag && opts._diag("defer", { jump: j, pending: pendingJump });
      } else {
        jump += j;
      }
    }
  };

  return {
    $dispose: () => {
      subscribers.clear();
    },
    $getStateVersion: () => stateVersion,
    $getRange: (bufferSize = 200) => {
      if (!_isViewportMeasured || isSSR) {
        // Return range for SSR, or return [0, -1] to render nothing, until the scroll offset and viewport size are determined.
        // https://github.com/inokawa/virtua/issues/415
        // https://github.com/inokawa/virtua/pull/818
        return _prevRange;
      }
      let startIndex: number;
      let endIndex: number;
      if (willPin()) {
        // The layout effect will jump straight to the end before paint. Only its
        // destination needs measuring, regardless of the distance from the viewport.
        const total = getTotalSize();
        const buffer = isEstimating() ? 0 : max(0, bufferSize);
        [startIndex, endIndex] = _prevRange = getRange(
          max(0, total - viewportSize - buffer),
          max(0, total),
        );
      } else if (_flushedJump) {
        // Return previous range for consistent render until next scroll event comes in.
        // And it must be clamped. https://github.com/inokawa/virtua/issues/597
        [startIndex, endIndex] = _prevRange;
      } else {
        let startOffset = max(0, getVisibleOffset());
        let endOffset = startOffset + viewportSize;

        // For faster initial render pass, returns without buffer if measurement seems to be in progress.
        if (!isEstimating()) {
          bufferSize = max(0, bufferSize);

          if (isFollowing() || _scrollDirection !== SCROLL_DOWN) {
            startOffset -= bufferSize;
          }
          if (isFollowing() || _scrollDirection !== SCROLL_UP) {
            endOffset += bufferSize;
          }
        }

        [startIndex, endIndex] = _prevRange = getRange(
          max(0, startOffset),
          max(0, endOffset),
        );
        if (_frozenRange) {
          startIndex = min(startIndex, _frozenRange[0]);
          endIndex = max(endIndex, _frozenRange[1]);
        }
      }

      return [max(startIndex, 0), min(endIndex, getLength() - 1)];
    },
    $isUnmeasuredItem: isSizeEqual,
    $getItemOffset: getItemOffset,
    $getItemSize: getItemSize,
    $getItemsLength: getLength,
    $getScrollOffset: () => scrollOffset,
    $getVisibleOffset: getVisibleOffset,
    $isScrolling: () => _scrollDirection !== SCROLL_IDLE,
    $getViewportSize: () => viewportSize,
    $getStartSpacerSize: () => startSpacerSize,
    $getTotalSize: getTotalSize,
    $getPendingJump: () => pendingJump,
    $isUserScrolling: () => _userScrolling,
    $isManualScrolling: () => _scrollMode === SCROLL_BY_MANUAL_SCROLL,
    $isShifting: () => _scrollMode === SCROLL_BY_SHIFT,
    $isFollowing: isFollowing,
    _setFollowing: (on, reason) => {
      if (_following !== on) {
        _following = on;
        if (!on) {
          _pinRequested = false;
        }
        opts._diag && opts._diag("follow", { on, reason });
        opts._onFollow && opts._onFollow(on, reason);
      }
    },
    _opts: opts,
    _flushJump: (canPin = true) => {
      if (canPin && willPin()) {
        // The absolute position of the end replaces any relative jump
        _pinRequested = false;
        jump = 0;
        _flushedJump = 0;
        return [0, false, isFollowing()];
      }
      _flushedJump = jump;
      jump = 0;
      return [_flushedJump, _scrollMode === SCROLL_BY_SHIFT, false];
    },
    $subscribe: (target, cb) => {
      const sub: [number, Subscriber] = [target, cb];
      subscribers.add(sub);
      return () => {
        subscribers.delete(sub);
      };
    },
    $update: (type, payload): void => {
      let shouldFlushPendingJump: boolean | undefined;
      let shouldSync: boolean | undefined;
      let mutated = 0;

      switch (type) {
        case ACTION_SCROLL: {
          if (payload === scrollOffset && _scrollMode === SCROLL_BY_NATIVE) {
            // Ignore scroll events from different direction
            break;
          }

          const flushedJump = _flushedJump;
          _flushedJump = 0;

          const delta = payload - scrollOffset;
          const distance = abs(delta);

          // Scroll event after jump compensation is not reliable because it may result in the opposite direction.
          // The delta of artificial scroll may not be equal with the jump because it may be batched with other scrolls.
          // And at least in latest Chrome/Firefox/Safari in 2023, setting value to scrollTop/scrollLeft can lose subpixel because its integer (sometimes float probably depending on dpr).
          const isJustJumped = flushedJump && distance < abs(flushedJump) + 1;

          // Scroll events are dispatched enough so it's ok to skip some of them.
          if (
            !isJustJumped &&
            // Ignore until manual scrolling.
            // In shifting, the scroll by its jump is ignored above, and any other scroll is a native one started before the shift ended:
            // the jumps in it must be deferred in iOS WebKit like in any other.
            // https://github.com/inokawa/virtua/pull/1068
            _scrollMode !== SCROLL_BY_MANUAL_SCROLL
          ) {
            _scrollDirection = delta < 0 ? SCROLL_UP : SCROLL_DOWN;
          }

          // TODO This will cause glitch in reverse infinite scrolling. Disable this until better solution is found.
          // if (
          //   pendingJump &&
          //   ((_scrollDirection === SCROLL_UP &&
          //     payload - max(pendingJump, 0) <= 0) ||
          //     (_scrollDirection === SCROLL_DOWN &&
          //       payload - min(pendingJump, 0) >= getScrollOffsetMax()))
          // ) {
          //   // Flush if almost reached to start or end
          //   shouldFlushPendingJump = true;
          // }

          if (isSSR) {
            isSSR = false;
          }

          scrollOffset = payload;
          mutated = UPDATE_SCROLL_EVENT;

          // Skip if offset is not changed
          // Scroll offset may exceed min or max especially in Safari's elastic scrolling.
          const relativeOffset = getRelativeScrollOffset();
          if (
            relativeOffset >= -viewportSize &&
            relativeOffset <= getTotalSize()
          ) {
            mutated += UPDATE_VIRTUAL_STATE;

            // Update synchronously if scrolled a lot
            shouldSync = distance > viewportSize;
          }
          break;
        }
        case ACTION_SCROLL_END: {
          mutated = UPDATE_SCROLL_END_EVENT;
          // Pin again in case the end has moved while pinning was deferred.
          // A jump deferred in a manual scroll is kept as before, since this may come before a slow smooth scroll ends and a write would stop it.
          requestPin();
          if (
            _scrollDirection !== SCROLL_IDLE ||
            _userScrolling ||
            _pinRequested
          ) {
            shouldFlushPendingJump = true;
            mutated += UPDATE_VIRTUAL_STATE;
          }
          _scrollDirection = SCROLL_IDLE;
          _scrollMode = SCROLL_BY_NATIVE;
          _frozenRange = NULL;
          _userScrolling = false;
          break;
        }
        case ACTION_CANCEL_MANUAL: {
          // The user took over an imperative scroll. Unlike scroll end, it does not report onScrollEnd.
          // A jump deferred in it is flushed at the end of the user's scroll, not under the finger just put down.
          _scrollMode = SCROLL_BY_NATIVE;
          _frozenRange = NULL;
          mutated = UPDATE_VIRTUAL_STATE;
          break;
        }
        case ACTION_USER_SCROLL: {
          _userScrolling = true;
          break;
        }
        case ACTION_PIN: {
          requestPin();
          if (_pinRequested) {
            mutated = UPDATE_VIRTUAL_STATE;
          }
          break;
        }
        case ACTION_SYNC_OFFSET: {
          // The offset after a write of our own. Its scroll event may come late, be coalesced with a scroll by the user,
          // or never come if the write did not move the position (e.g. clamped at the end).
          // Taking it now keeps the event from being taken for a scroll, and stops returning the previous range.
          if (payload !== scrollOffset || _flushedJump) {
            mutated = UPDATE_VIRTUAL_STATE;
            if (payload !== scrollOffset) {
              mutated += UPDATE_SCROLL_EVENT;
            }
          }
          _flushedJump = 0;
          scrollOffset = payload;
          break;
        }
        case ACTION_ITEM_RESIZE: {
          const updated = payload.filter(
            ([index, size]) => !isSizeEqual(index, size),
          );

          // Skip if all items are cached and not updated
          if (!updated.length) {
            break;
          }

          // Calculate jump by resize to minimize junks in appearance
          applyJump(
            resize(updated, shouldKeep, getVisibleOffset(), viewportSize),
          );
          requestPin();

          mutated = UPDATE_VIRTUAL_STATE + UPDATE_SIZE_EVENT;

          // Synchronous update is necessary in current design to minimize visible glitch in concurrent rendering.
          // However this seems to be the main cause of the errors from ResizeObserver.
          // https://github.com/inokawa/virtua/issues/470
          //
          // And in React, synchronous update with flushSync after asynchronous update will overtake the asynchronous one.
          // If items resize happens just after scroll, race condition can occur depending on implementation.
          shouldSync = true;
          break;
        }
        case ACTION_VIEWPORT_RESIZE: {
          if (viewportSize !== payload) {
            if (!viewportSize) {
              _isViewportMeasured = shouldSync = true;
            }
            viewportSize = payload;
            mutated = UPDATE_VIRTUAL_STATE + UPDATE_SIZE_EVENT;
            requestPin();
            if (_pinRequested) {
              // Pin before the next paint
              shouldSync = true;
            }
          }
          break;
        }
        case ACTION_ITEMS_LENGTH_CHANGE: {
          requestPin();
          if (payload[1]) {
            applyJump(setLength(payload[0], true));
            _scrollMode = SCROLL_BY_SHIFT;
            mutated = UPDATE_VIRTUAL_STATE;
          } else {
            setLength(payload[0]);
            // https://github.com/inokawa/virtua/issues/552
            // https://github.com/inokawa/virtua/issues/557
            mutated = UPDATE_VIRTUAL_STATE;
          }
          break;
        }
        case ACTION_START_OFFSET_CHANGE: {
          startSpacerSize = payload;
          break;
        }
        case ACTION_START_MARGIN_CHANGE: {
          // The content before the virtualizer changed its size: keep the visible items where they are
          const delta = payload - startSpacerSize;
          startSpacerSize = payload;
          if (isFollowing()) {
            requestPin();
          } else if (scrollOffset > 0) {
            applyJump(delta);
          }
          mutated = UPDATE_VIRTUAL_STATE;
          break;
        }
        case ACTION_MANUAL_SCROLL: {
          _scrollMode = SCROLL_BY_MANUAL_SCROLL;
          break;
        }
        case ACTION_RELAYOUT: {
          // It never requests a synchronous update, so it's safe to dispatch during render.
          if (payload != NULL) {
            applyJump(payload);
            mutated = UPDATE_VIRTUAL_STATE;
          }
          break;
        }
        case ACTION_BEFORE_MANUAL_SMOOTH_SCROLL: {
          _frozenRange = getRange(payload, payload + viewportSize);
          mutated = UPDATE_VIRTUAL_STATE;
          break;
        }
      }

      if (mutated) {
        stateVersion = (stateVersion & MAX_INT_32) + 1;

        if (shouldFlushPendingJump && pendingJump) {
          jump += pendingJump;
          pendingJump = 0;
        }

        subscribers.forEach(([target, cb]) => {
          // Early return to skip React's computation
          if (!(mutated & target)) {
            return;
          }
          // https://github.com/facebook/react/issues/25191
          // https://github.com/facebook/react/blob/a5fc797db14c6e05d4d5c4dbb22a0dd70d41f5d5/packages/react-reconciler/src/ReactFiberWorkLoop.js#L1443-L1447
          cb(shouldSync);
        });
      }
    },
  };
};
