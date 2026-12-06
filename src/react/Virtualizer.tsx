import {
  type JSX,
  type ReactElement,
  forwardRef,
  useImperativeHandle,
  type ReactNode,
  useRef,
  type RefObject,
  useReducer,
  type Ref,
} from "react";
import {
  UPDATE_SCROLL_EVENT,
  ACTION_ITEMS_LENGTH_CHANGE,
  createVirtualStore,
  createListLayout,
  UPDATE_VIRTUAL_STATE,
  UPDATE_SCROLL_END_EVENT,
  UPDATE_SIZE_EVENT,
  getScrollSize,
  ACTION_START_OFFSET_CHANGE,
  ACTION_START_MARGIN_CHANGE,
  createContainerDriver,
  scrollTo,
  scrollBy,
  scrollToIndex,
  type CacheSnapshot,
  type ScrollToIndexOpts,
  type FollowEndReason,
  microtask,
  sort,
} from "../core/index.js";
import { useIsomorphicLayoutEffect } from "./useIsomorphicLayoutEffect.js";
import { getKey, refKey } from "./utils.js";
import { useStatic } from "./useStatic.js";
import { useLatestRef } from "./useLatestRef.js";
import { ListItem } from "./ListItem.js";
import { flushSync } from "react-dom";
import { useChildren } from "./useChildren.js";
import {
  type CustomContainerComponent,
  type CustomItemComponent,
} from "./types.js";

/**
 * Methods of {@link Virtualizer}.
 */
export interface VirtualizerHandle {
  /**
   * Get current {@link CacheSnapshot}.
   */
  readonly cache: CacheSnapshot;
  /**
   * Get current scrollTop, or scrollLeft if horizontal: true. Always positive even in RTL.
   */
  readonly scrollOffset: number;
  /**
   * Get current scrollHeight, or scrollWidth if horizontal: true.
   */
  readonly scrollSize: number;
  /**
   * Get current clientHeight, or clientWidth if horizontal: true.
   */
  readonly viewportSize: number;
  /**
   * Find nearest item index from offset.
   * @param offset offset in pixels from the start of the scroll container
   */
  findItemIndex(offset: number): number;
  /**
   * Get item offset from start.
   * @param index index of item
   */
  getItemOffset(index: number): number;
  /**
   * Get item size.
   * @param index index of item
   */
  getItemSize(index: number): number;
  /**
   * Scroll to the item specified by index.
   * @param index index of item
   * @param opts options
   */
  scrollToIndex(index: number, opts?: ScrollToIndexOpts): void;
  /**
   * Scroll to the given offset.
   * @param offset offset from start
   */
  scrollTo(offset: number): void;
  /**
   * Scroll by the given offset.
   * @param offset offset from current position
   */
  scrollBy(offset: number): void;
  /**
   * Scroll to the end and keep following it. Requires {@link VirtualizerProps.followEnd}.
   */
  scrollToEnd(opts?: { smooth?: boolean }): void;
  /**
   * Whether the end is being followed. See {@link VirtualizerProps.followEnd}.
   */
  readonly isFollowingEnd: boolean;
  /**
   * Whether the user is scrolling now (a touch, its momentum, a wheel, a scrollbar drag), as opposed to an imperative or programmatic scroll.
   */
  readonly isUserScrolling: boolean;
  /**
   * Size changes above the viewport whose scroll compensation is deferred until the user's scroll ends (iOS WebKit).
   */
  readonly pendingJump: number;
}

/**
 * Props of {@link Virtualizer}.
 */
export interface VirtualizerProps<T = unknown> {
  /**
   * Elements rendered by this component.
   *
   * You can also pass a function and set {@link VirtualizerProps.data} to create elements lazily.
   */
  children: ReactNode | ((data: T, index: number) => ReactElement);
  /**
   * The data items rendered by this component. If you set a function to {@link VirtualizerProps.children}, you have to set this prop.
   */
  data?: ArrayLike<T>;
  /**
   * Extra item space in pixels to render before/after the viewport. The minimum value is 0. Lower value will give better performance but you can increase to avoid showing blank items in fast scrolling.
   * @defaultValue 200
   */
  bufferSize?: number;
  /**
   * Item size hint for unmeasured items in pixels. It will help to reduce scroll jump when items are measured if used properly.
   *
   * - If not set, initial item sizes will be automatically estimated from measured sizes. This is recommended for most cases.
   * - If set, you can opt out estimation and use the value as initial item size.
   */
  itemSize?: number;
  /**
   * Set true only when items are added to or removed from the start of the list, such as when older items are loaded in reverse infinite scrolling. In that case, the scroll position is maintained from the end of the list instead of the start.
   *
   * **Do not set true in any other case, as it can cause unexpected behavior.**
   */
  shift?: boolean;
  /**
   * If true, rendered as a horizontally scrollable list. Otherwise rendered as a vertically scrollable list.
   */
  horizontal?: boolean;
  /**
   * List of indexes that should be always mounted, even when off screen.
   */
  keepMounted?: readonly number[];
  /**
   * You can restore cache by passing a {@link CacheSnapshot} on mount. This is useful when you want to restore scroll position after navigation. The snapshot can be obtained from {@link VirtualizerHandle.cache}.
   *
   * **The length of items should be the same as when you take the snapshot, otherwise restoration may not work as expected.**
   */
  cache?: CacheSnapshot;
  /**
   * The offset to the scrollable parent before virtualizer in pixels. If you put an element before virtualizer, you have to set its height to this prop.
   */
  startMargin?: number;
  /**
   * A prop for SSR. If set, the specified amount of items will be mounted in the initial rendering regardless of the container size until hydrated. The minimum value is 0.
   */
  ssrCount?: number;
  /**
   * Component or element type for container element.
   * @defaultValue "div"
   */
  as?: keyof JSX.IntrinsicElements | CustomContainerComponent;
  /**
   * Component or element type for item element. This component will get {@link CustomItemComponentProps} as props.
   * @defaultValue "div"
   */
  item?: keyof JSX.IntrinsicElements | CustomItemComponent;
  /**
   * Reference to the scrollable element. The default will get the direct parent element of virtualizer.
   */
  scrollRef?: RefObject<HTMLElement | null>;
  /**
   * Callback invoked whenever scroll offset changes.
   * @param offset Current scrollTop, or scrollLeft if horizontal: true.
   */
  onScroll?: (offset: number) => void;
  /**
   * Callback invoked when scrolling stops.
   */
  onScrollEnd?: () => void;
  /**
   * Callback invoked when the size of the viewport or the items changes.
   */
  onResize?: () => void;
  /**
   * If true, the end of the list is kept at the end of the viewport while the viewport is at the end, like a chat log:
   * when items are added or resized, and when the viewport is resized, the virtualizer scrolls to the end by itself.
   * Following stops when the user scrolls away from the end and starts again when the viewport reaches the end,
   * or with {@link VirtualizerHandle.scrollToEnd}. It starts following on mount.
   */
  followEnd?: boolean;
  /**
   * Distance from the end in pixels that still counts as being at the end, for {@link VirtualizerProps.followEnd}.
   * @defaultValue 0
   */
  followEndThreshold?: number;
  /**
   * Callback invoked when following the end starts or stops.
   */
  onFollowEndChange?: (following: boolean, reason: FollowEndReason) => void;
  /**
   * When to defer the scroll compensation of resized items in iOS WebKit, where writing the scroll position stops scrolling.
   * - `scrolling`: during any scroll
   * - `gesture`: only during a scroll by the user (a touch with its momentum, a wheel, a scrollbar drag). Scrolls written by the app are compensated at once.
   * @defaultValue "scrolling"
   */
  deferDuring?: "scrolling" | "gesture";
  /**
   * Time in milliseconds without scroll events before the scroll is considered ended.
   * @defaultValue 150
   */
  scrollEndDelay?: number;
  /**
   * If true, a change of {@link VirtualizerProps.startMargin} keeps the visible items where they are (or the end, while following the end).
   */
  anchorStartMargin?: boolean;
  /**
   * Callback for diagnostics of the scroll handling.
   */
  onDiagnostic?: (type: string, data: Record<string, unknown>) => void;
}

/**
 * Customizable list virtualizer for advanced usage. See {@link VirtualizerProps} and {@link VirtualizerHandle}.
 */
export const Virtualizer = /*#__PURE__*/ forwardRef<
  VirtualizerHandle,
  VirtualizerProps
>(
  (
    {
      children,
      data,
      bufferSize,
      itemSize,
      shift,
      horizontal: horizontalProp,
      keepMounted,
      cache,
      startMargin = 0,
      ssrCount,
      as: Element = "div",
      item: ItemElement = "div",
      scrollRef,
      onScroll: onScrollProp,
      onScrollEnd: onScrollEndProp,
      onResize: onResizeProp,
      followEnd,
      followEndThreshold = 0,
      onFollowEndChange,
      deferDuring,
      scrollEndDelay = 150,
      anchorStartMargin,
      onDiagnostic,
    },
    ref,
  ): ReactElement => {
    // Opted out on purpose. React Compiler has nothing to gain here for now: scrolling is bound by DOM mount/unmount and layout rather than scripting, the items are already memoized by React.memo, and the visible range and positions read from the store below change on every store update.
    // Making those reads memoizable needs an immutable snapshot per update, which costs allocation with useReducer or synchronous updates with useSyncExternalStore.
    "use no memo";

    Element = Element as "div";

    const [renderElement, count] = useChildren(children, data);

    const containerRef = useRef<HTMLDivElement>(null);

    const isSSR = useRef(!!ssrCount);

    const onScroll = useLatestRef(onScrollProp);
    const onScrollEnd = useLatestRef(onScrollEndProp);
    const onResize = useLatestRef(onResizeProp);
    const onFollowEnd = useLatestRef(onFollowEndChange);
    const onDiag = useLatestRef(onDiagnostic);

    const [store, layout, driver, isHorizontal] = useStatic(() => {
      const _isHorizontal = !!horizontalProp;
      const _layout = createListLayout(count, itemSize, cache);
      const _store = createVirtualStore(_layout, ssrCount);
      return [
        _store,
        _layout,
        createContainerDriver(_store, _isHorizontal),
        _isHorizontal,
      ];
    });

    const opts = store._opts;
    const isGestureDefer = deferDuring === "gesture";
    opts._deferOnGesture = isGestureDefer;
    opts._followEnd = !!followEnd;
    opts._followThreshold = followEndThreshold;
    opts._scrollEndDelay = scrollEndDelay;
    opts._onFollow = (on, reason) =>
      onFollowEnd[refKey] && onFollowEnd[refKey](on, reason);
    opts._diag = onDiagnostic
      ? (type, data) => onDiag[refKey] && onDiag[refKey](type, data)
      : null;

    // The elements length and cached items length are different just after element is added/removed.
    if (count !== store.$getItemsLength()) {
      store.$update(ACTION_ITEMS_LENGTH_CHANGE, [count, shift]);
    }
    if (startMargin !== store.$getStartSpacerSize()) {
      store.$update(
        anchorStartMargin
          ? ACTION_START_MARGIN_CHANGE
          : ACTION_START_OFFSET_CHANGE,
        startMargin,
      );
    }

    const [stateVersion, rerender] = useReducer(
      store.$getStateVersion,
      undefined,
      store.$getStateVersion,
    );

    const isScrolling = store.$isScrolling();
    // While jumps are deferred, the items above are painted above their positions. Shrink the container by the same amount
    // so that its end stays at the end of the last item, instead of leaving a gap after it.
    const totalSize =
      store.$getTotalSize() - (isGestureDefer ? store.$getPendingJump() : 0);

    const items: ReactElement[] = [];

    const renderItem = (index: number) => {
      const e = renderElement(index);

      return (
        <ListItem
          key={getKey(e, index)}
          _resizer={driver.$observeItem}
          _index={index}
          _offset={store.$getItemOffset(index)}
          _hide={store.$isUnmeasuredItem(index)}
          _as={ItemElement as "div"}
          _children={e}
          _isHorizontal={isHorizontal}
          _isSSR={isSSR[refKey]}
        />
      );
    };

    useIsomorphicLayoutEffect(() => {
      isSSR[refKey] = false;

      // store must be subscribed first because others may dispatch update on init depending on implementation
      store.$subscribe(UPDATE_VIRTUAL_STATE, (sync) => {
        if (sync) {
          flushSync(rerender);
        } else {
          rerender();
        }
      });
      store.$subscribe(UPDATE_SCROLL_EVENT, () => {
        onScroll[refKey] && onScroll[refKey](store.$getScrollOffset());
      });
      store.$subscribe(UPDATE_SCROLL_END_EVENT, () => {
        onScrollEnd[refKey] && onScrollEnd[refKey]();
      });
      store.$subscribe(UPDATE_SIZE_EVENT, () => {
        onResize[refKey] && onResize[refKey]();
      });
      const container = containerRef[refKey]!;
      if (scrollRef) {
        // parent's ref doesn't exist when useLayoutEffect is called
        microtask(() => {
          // https://github.com/inokawa/virtua/pull/733
          if (scrollRef[refKey]) {
            driver.$observe(container, scrollRef[refKey]);
          }
        });
      } else {
        driver.$observe(container);
      }

      return () => {
        store.$dispose();
        driver.$dispose();
      };
    }, []);

    // Start following when followEnd is set on mount. When it is set later, follow only if the viewport is at the end.
    const followMounted = useRef(false);
    useIsomorphicLayoutEffect(() => {
      if (!followEnd) {
        store._setFollowing(false, "api");
      } else if (!followMounted[refKey]) {
        store._setFollowing(true, "api");
      } else {
        const viewport = scrollRef
          ? scrollRef[refKey]
          : containerRef[refKey]?.parentElement;
        const atEnd =
          !!viewport &&
          viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop <=
            followEndThreshold + 1;
        store._setFollowing(atEnd, "api");
      }
      followMounted[refKey] = true;
    }, [!!followEnd]);

    useIsomorphicLayoutEffect(() => {
      driver.$effect();
    }, [stateVersion]);

    useImperativeHandle(ref, () => {
      return {
        get cache() {
          return layout.$snapshot();
        },
        get scrollOffset() {
          return store.$getScrollOffset();
        },
        get scrollSize() {
          return getScrollSize(store);
        },
        get viewportSize() {
          return store.$getViewportSize();
        },
        findItemIndex: (offset) =>
          layout.$findIndex(offset - store.$getStartSpacerSize()),
        getItemOffset: store.$getItemOffset,
        getItemSize: store.$getItemSize,
        scrollToIndex: (index, opts) =>
          scrollToIndex(driver, store, index, opts),
        scrollTo: (offset) => scrollTo(driver, offset),
        scrollBy: (offset) => scrollBy(driver, store, offset),
        scrollToEnd: (opts) => driver.$scrollToEnd(opts && opts.smooth),
        get isFollowingEnd() {
          return store.$isFollowing();
        },
        get isUserScrolling() {
          return store.$isUserScrolling();
        },
        get pendingJump() {
          return store.$getPendingJump();
        },
      };
    }, []);

    if (keepMounted) {
      const mounted = new Set(keepMounted);
      for (let [i, j] = store.$getRange(bufferSize); i <= j; i++) {
        mounted.add(i);
      }
      sort([...mounted]).forEach((index) => {
        if (index < count) {
          items.push(renderItem(index));
        }
      });
    } else {
      for (let [i, j] = store.$getRange(bufferSize); i <= j; i++) {
        items.push(renderItem(i));
      }
    }

    return (
      <Element
        ref={containerRef}
        style={{
          contain: "size style", // https://github.com/inokawa/virtua/pull/775 https://github.com/inokawa/virtua/issues/800
          overflowAnchor: "none", // opt out browser's scroll anchoring because it will conflict with scroll anchoring of virtualizer
          flex: "none", // flex style can break layout
          position: "relative",
          width: isHorizontal ? totalSize : "100%",
          height: isHorizontal ? "100%" : totalSize,
          pointerEvents: isScrolling ? "none" : undefined,
        }}
      >
        {items}
      </Element>
    );
  },
) as <T>(
  props: VirtualizerProps<T> & { ref?: Ref<VirtualizerHandle> },
) => ReactElement;
