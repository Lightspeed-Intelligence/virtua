import { afterEach, describe, expect, it, vi } from "vitest";
import { render, rerender } from "../spec/browser/react.js";
import { createRef } from "react";
import { flushSync } from "react-dom";
import { Virtualizer, type VirtualizerHandle } from "./react/index.js";
import { cleanupScroll, getVirtualizer } from "../spec/browser/index.js";
import { delay, nextFrame, range } from "../spec/utils.js";

// The deferral of jumps applies to iOS WebKit only, so the tests that check it pretend to be one
vi.mock("./core/environment.js", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./core/environment.js")>();
  return { ...actual, isIOSWebKit: () => true };
});

afterEach(cleanupScroll);

const VIEWPORT = 400;

// Like a chat: a list of messages, the last of which grows while it is written
const Chat = ({
  heights,
  handle,
  followEnd = true,
  deferDuring = "gesture",
  onFollowEndChange,
  startMargin,
}: {
  heights: number[];
  handle?: React.Ref<VirtualizerHandle>;
  followEnd?: boolean;
  deferDuring?: "scrolling" | "gesture";
  onFollowEndChange?: (on: boolean, reason: string) => void;
  startMargin?: number;
}) => (
  <div style={{ height: VIEWPORT, overflowY: "auto" }}>
    {startMargin ? <div style={{ height: startMargin }} /> : null}
    <Virtualizer
      ref={handle}
      data={heights}
      followEnd={followEnd}
      deferDuring={deferDuring}
      scrollEndDelay={400}
      startMargin={startMargin}
      anchorStartMargin
      onFollowEndChange={onFollowEndChange}
    >
      {(h, i) => (
        <div key={i} style={{ height: h }}>
          message-{i}
        </div>
      )}
    </Virtualizer>
  </div>
);

// Distance from the bottom of the last rendered item to the bottom of the viewport
const gapAtEnd = (viewport: HTMLElement, container: HTMLElement) => {
  let bottom = -Infinity;
  for (const el of Array.from(container.children) as HTMLElement[]) {
    bottom = Math.max(bottom, el.getBoundingClientRect().bottom);
  }
  return viewport.getBoundingClientRect().bottom - bottom;
};

// Wait until all the items are measured: a scroll before that is compensated for the estimated sizes
const settle = (viewport: HTMLElement, heights: number[]) =>
  expect
    .poll(() => viewport.scrollHeight)
    .toBe(heights.reduce((a, b) => a + b, 0));

// Resolves after the next paint. The resize observers of a frame run before its paint, but after its animation frame callbacks.
const afterPaint = () =>
  new Promise<void>((resolve) =>
    requestAnimationFrame(() => setTimeout(resolve, 0)),
  );

const frames = async (n: number) => {
  for (let i = 0; i < n; i++) await nextFrame();
};

describe("followEnd", () => {
  it("keeps the end at the end of the viewport while the last item grows", async () => {
    const heights = range(30, () => 60);
    const root = render(<Chat heights={heights} />);
    const { viewport, container } = await getVirtualizer(root);
    await expect.poll(() => gapAtEnd(viewport, container)).toBe(0);

    // The gap in every painted frame. The growth is committed at once, not to miss the first frame painted with it.
    let maxGap = 0;
    for (let i = 0; i < 40; i++) {
      heights[heights.length - 1]! += 18;
      flushSync(() => rerender(root, <Chat heights={[...heights]} />));
      for (let j = 0; j < 3; j++) {
        await afterPaint();
        maxGap = Math.max(maxGap, Math.abs(gapAtEnd(viewport, container)));
      }
    }
    expect(maxGap).toBeLessThanOrEqual(1);
  });

  it("does not defer jumps for its own pinning, so no gap opens under the end", async () => {
    const heights = range(30, () => 60);
    const handle = createRef<VirtualizerHandle>();
    const root = render(<Chat heights={heights} handle={handle} />);
    const { viewport, container } = await getVirtualizer(root);
    await expect.poll(() => gapAtEnd(viewport, container)).toBe(0);

    let maxPending = 0;
    for (let i = 0; i < 30; i++) {
      heights[heights.length - 1]! += 24;
      rerender(root, <Chat heights={[...heights]} handle={handle} />);
      await nextFrame();
      maxPending = Math.max(maxPending, handle.current!.pendingJump);
    }
    expect(maxPending).toBe(0);
    expect(handle.current!.isUserScrolling).toBe(false);
  });

  it("is not left scrolling by its own pins", async () => {
    const heights = range(30, () => 60);
    const root = render(<Chat heights={heights} />);
    const { viewport, container } = await getVirtualizer(root);
    await expect.poll(() => gapAtEnd(viewport, container)).toBe(0);
    await delay(600);
    // Items are not tappable while the virtualizer thinks it is scrolling
    expect(container.style.pointerEvents).not.toBe("none");
  });

  it("follows appended items", async () => {
    let heights = range(20, () => 80);
    const root = render(<Chat heights={heights} />);
    const { viewport, container } = await getVirtualizer(root);
    await expect.poll(() => gapAtEnd(viewport, container)).toBe(0);
    for (let i = 0; i < 5; i++) {
      heights = [...heights, 120];
      rerender(root, <Chat heights={heights} />);
      await frames(3);
      expect(Math.abs(gapAtEnd(viewport, container))).toBeLessThanOrEqual(1);
    }
  });

  it("stops following when the user scrolls up, and keeps the position while the end grows", async () => {
    const heights = range(30, () => 60);
    const changes: [boolean, string][] = [];
    const onChange = (on: boolean, reason: string) =>
      changes.push([on, reason]);
    const root = render(
      <Chat heights={heights} onFollowEndChange={onChange} />,
    );
    const { viewport, container } = await getVirtualizer(root);
    await expect.poll(() => gapAtEnd(viewport, container)).toBe(0);

    viewport.dispatchEvent(new WheelEvent("wheel", { deltaY: -300 }));
    viewport.scrollTop -= 300;
    await frames(3);
    expect(changes.at(-1)).toEqual([false, "gesture"]);
    const reading = viewport.scrollTop;

    for (let i = 0; i < 10; i++) {
      heights[heights.length - 1]! += 30;
      rerender(
        root,
        <Chat heights={[...heights]} onFollowEndChange={onChange} />,
      );
      await frames(2);
    }
    expect(Math.abs(viewport.scrollTop - reading)).toBeLessThanOrEqual(1);
  });

  it("follows again from scrollToEnd", async () => {
    const heights = range(30, () => 60);
    const handle = createRef<VirtualizerHandle>();
    const root = render(<Chat heights={heights} handle={handle} />);
    const { viewport, container } = await getVirtualizer(root);
    await expect.poll(() => gapAtEnd(viewport, container)).toBe(0);
    viewport.dispatchEvent(new WheelEvent("wheel", { deltaY: -500 }));
    viewport.scrollTop -= 500;
    await frames(3);
    expect(handle.current!.isFollowingEnd).toBe(false);

    handle.current!.scrollToEnd();
    await expect.poll(() => gapAtEnd(viewport, container)).toBe(0);
    expect(handle.current!.isFollowingEnd).toBe(true);
    heights[heights.length - 1]! += 200;
    rerender(root, <Chat heights={[...heights]} handle={handle} />);
    await expect
      .poll(() => Math.abs(gapAtEnd(viewport, container)))
      .toBeLessThanOrEqual(1);
  });

  it("does not stop following by a tap", async () => {
    const heights = range(30, () => 60);
    const handle = createRef<VirtualizerHandle>();
    const root = render(<Chat heights={heights} handle={handle} />);
    const { viewport, container } = await getVirtualizer(root);
    await expect.poll(() => gapAtEnd(viewport, container)).toBe(0);

    const item = container.lastElementChild!;
    item.dispatchEvent(new Event("touchstart", { bubbles: true }));
    heights[heights.length - 1]! += 100;
    rerender(root, <Chat heights={[...heights]} handle={handle} />);
    await frames(3);
    item.dispatchEvent(new Event("touchend", { bubbles: true }));
    await expect
      .poll(() => Math.abs(gapAtEnd(viewport, container)))
      .toBeLessThanOrEqual(1);
    expect(handle.current!.isFollowingEnd).toBe(true);
  });

  it("keeps the content above the virtualizer from moving the end", async () => {
    const heights = range(30, () => 60);
    const root = render(<Chat heights={heights} startMargin={40} />);
    const { viewport, container } = await getVirtualizer(root);
    await expect.poll(() => gapAtEnd(viewport, container)).toBe(0);
    rerender(root, <Chat heights={heights} startMargin={78} />);
    await expect
      .poll(() => Math.abs(gapAtEnd(viewport, container)))
      .toBeLessThanOrEqual(1);
  });

  it("keeps the reading position when the content above the virtualizer changes", async () => {
    const heights = range(30, () => 60);
    const root = render(
      <Chat heights={heights} startMargin={40} followEnd={false} />,
    );
    const { viewport, container } = await getVirtualizer(root);
    viewport.scrollTop = 600;
    await frames(3);
    await delay(500);
    const item = container.querySelector<HTMLElement>("div")!;
    const firstVisible = () => {
      const top = viewport.getBoundingClientRect().top;
      return (Array.from(container.children) as HTMLElement[]).find(
        (el) => el.getBoundingClientRect().bottom > top,
      )!;
    };
    const anchor = firstVisible();
    const before = anchor.getBoundingClientRect().top;
    rerender(
      root,
      <Chat heights={heights} startMargin={78} followEnd={false} />,
    );
    await frames(3);
    expect(item).toBeDefined();
    expect(
      Math.abs(anchor.getBoundingClientRect().top - before),
    ).toBeLessThanOrEqual(1);
  });
});

describe("deferDuring gesture (iOS WebKit)", () => {
  it("defers jumps only while the user scrolls, and applies them at scroll end", async () => {
    const heights = range(60, () => 60);
    const handle = createRef<VirtualizerHandle>();
    const root = render(
      <Chat heights={heights} handle={handle} followEnd={false} />,
    );
    const { viewport } = await getVirtualizer(root);
    await settle(viewport, heights);
    viewport.scrollTop = 1200;
    await delay(600);

    // A user scroll: touch, move, scroll
    viewport.dispatchEvent(new Event("touchstart", { bubbles: true }));
    viewport.dispatchEvent(new Event("touchmove", { bubbles: true }));
    viewport.scrollTop -= 200;
    await frames(2);
    expect(handle.current!.isUserScrolling).toBe(true);

    // An item above the viewport (in the buffer, so mounted) grows during the scroll: deferred
    heights[15]! += 120;
    rerender(
      root,
      <Chat heights={[...heights]} handle={handle} followEnd={false} />,
    );
    await expect.poll(() => handle.current!.pendingJump).toBe(120);
    viewport.dispatchEvent(new Event("touchend", { bubbles: true }));

    // Applied after scroll end
    await expect
      .poll(() => handle.current!.pendingJump, { timeout: 3000 })
      .toBe(0);
    expect(handle.current!.isUserScrolling).toBe(false);
  });

  it("ends the scroll even if touchend is lost with a removed node", async () => {
    const heights = range(60, () => 60);
    const handle = createRef<VirtualizerHandle>();
    const root = render(
      <Chat heights={heights} handle={handle} followEnd={false} />,
    );
    const { viewport, container } = await getVirtualizer(root);
    await settle(viewport, heights);
    viewport.scrollTop = 1200;
    await delay(600);

    const touched = container.lastElementChild as HTMLElement;
    touched.dispatchEvent(new Event("touchstart", { bubbles: true }));
    touched.dispatchEvent(new Event("touchmove", { bubbles: true }));
    viewport.scrollTop -= 1000; // the touched item is unmounted
    await frames(3);
    expect(touched.isConnected).toBe(false);
    heights[2]! += 80;
    rerender(
      root,
      <Chat heights={[...heights]} handle={handle} followEnd={false} />,
    );
    await expect.poll(() => handle.current!.pendingJump).toBe(80);
    // The end of the touch goes to the removed node only
    touched.dispatchEvent(new Event("touchend", { bubbles: true }));
    await expect
      .poll(() => handle.current!.pendingJump, { timeout: 3000 })
      .toBe(0);
  });

  it("does not leave a gap at the end while jumps are deferred", async () => {
    const heights = range(40, () => 60);
    const handle = createRef<VirtualizerHandle>();
    const root = render(<Chat heights={heights} handle={handle} />);
    const { viewport, container } = await getVirtualizer(root);
    await expect.poll(() => gapAtEnd(viewport, container)).toBe(0);

    viewport.dispatchEvent(new Event("touchstart", { bubbles: true }));
    viewport.dispatchEvent(new Event("touchmove", { bubbles: true }));
    viewport.scrollTop -= 100;
    await frames(2);
    heights[30]! += 90; // above the viewport
    rerender(root, <Chat heights={[...heights]} handle={handle} />);
    await expect.poll(() => handle.current!.pendingJump).toBe(90);
    // The scrollable end is the end of the last item, not 90px after it
    viewport.dispatchEvent(new Event("touchmove", { bubbles: true }));
    viewport.scrollTop = viewport.scrollHeight;
    await frames(3);
    expect(handle.current!.pendingJump).toBe(90);
    expect(container.lastElementChild!.textContent).toBe(
      `message-${heights.length - 1}`,
    );
    expect(Math.abs(gapAtEnd(viewport, container))).toBeLessThanOrEqual(1);
    viewport.dispatchEvent(new Event("touchend", { bubbles: true }));
  });

  it("pins soon after a fling lands at the end, without waiting for the whole scroll end delay", async () => {
    const heights = range(40, () => 60);
    const handle = createRef<VirtualizerHandle>();
    const root = render(<Chat heights={heights} handle={handle} />);
    const { viewport, container } = await getVirtualizer(root);
    await expect.poll(() => gapAtEnd(viewport, container)).toBe(0);
    await delay(600);

    // Fling up, then back down: the momentum lands at the end after the finger has left
    viewport.dispatchEvent(new Event("touchstart", { bubbles: true }));
    viewport.dispatchEvent(new Event("touchmove", { bubbles: true }));
    viewport.scrollTop -= 300;
    await frames(2);
    viewport.dispatchEvent(new Event("touchend", { bubbles: true }));
    viewport.scrollTop = viewport.scrollHeight;
    await frames(1);
    expect(handle.current!.isUserScrolling).toBe(true);

    // The end grows while the bounce settles
    const start = performance.now();
    heights[heights.length - 1]! += 50;
    rerender(root, <Chat heights={[...heights]} handle={handle} />);
    await expect
      .poll(
        () =>
          Math.abs(gapAtEnd(viewport, container)) <= 1 &&
          !handle.current!.isUserScrolling,
        { interval: 10, timeout: 3000 },
      )
      .toBe(true);
    // The scroll end delay is 400ms
    expect(performance.now() - start).toBeLessThan(250);
  });

  it("keeps following when the end grows past the offset while it bounces back from past the end", async () => {
    const heights = range(40, () => 60);
    const handle = createRef<VirtualizerHandle>();
    const changes: [boolean, string][] = [];
    const onChange = (on: boolean, reason: string) =>
      changes.push([on, reason]);
    const chat = () => (
      <Chat
        heights={[...heights]}
        handle={handle}
        onFollowEndChange={onChange}
      />
    );
    const root = render(chat());
    const { viewport, container } = await getVirtualizer(root);
    await expect.poll(() => gapAtEnd(viewport, container)).toBe(0);
    await delay(600);
    const max = viewport.scrollHeight - viewport.clientHeight;

    // A fling lands at the end after the finger has left. While it bounces, iOS WebKit reports offsets past the end.
    viewport.dispatchEvent(new Event("touchstart", { bubbles: true }));
    viewport.dispatchEvent(new Event("touchmove", { bubbles: true }));
    viewport.dispatchEvent(new Event("touchend", { bubbles: true }));
    const real = Object.getOwnPropertyDescriptor(
      Element.prototype,
      "scrollTop",
    )!;
    let reported = max + 20;
    Object.defineProperty(viewport, "scrollTop", {
      configurable: true,
      get: () => reported,
      set: (v: number) => real.set!.call(viewport, v),
    });
    try {
      viewport.dispatchEvent(new Event("scroll"));
      await nextFrame();
      // The end grows by 30px while the offset comes back: from then on it is below the end and going up
      heights[heights.length - 1]! += 30;
      rerender(root, chat());
      for (let i = 0; i < 20; i++) {
        reported--;
        viewport.dispatchEvent(new Event("scroll"));
        await nextFrame();
      }
      expect(viewport.scrollHeight - viewport.clientHeight).toBe(max + 30);
      expect(handle.current!.isFollowingEnd).toBe(true);
    } finally {
      delete (viewport as { scrollTop?: number }).scrollTop;
    }
    // Pinned to the new end once the bounce has settled
    await expect
      .poll(
        () =>
          Math.abs(gapAtEnd(viewport, container)) <= 1 &&
          !handle.current!.isUserScrolling,
        { interval: 10, timeout: 3000 },
      )
      .toBe(true);
    expect(changes.filter(([on]) => !on)).toEqual([]);
  });

  it("waits the whole scroll end delay for a fling that stops short of the end", async () => {
    const heights = range(40, () => 60);
    const handle = createRef<VirtualizerHandle>();
    const root = render(<Chat heights={heights} handle={handle} />);
    const { viewport, container } = await getVirtualizer(root);
    await expect.poll(() => gapAtEnd(viewport, container)).toBe(0);
    await delay(600);

    viewport.dispatchEvent(new Event("touchstart", { bubbles: true }));
    viewport.dispatchEvent(new Event("touchmove", { bubbles: true }));
    viewport.scrollTop -= 300;
    await frames(2);
    viewport.dispatchEvent(new Event("touchend", { bubbles: true }));
    viewport.scrollTop += 200; // the momentum stops 100px short of the end
    await delay(250);
    // Momentum may still be going on: nothing is written yet
    expect(handle.current!.isUserScrolling).toBe(true);
    await expect
      .poll(() => handle.current!.isUserScrolling, { timeout: 3000 })
      .toBe(false);
  });

  it("defers in any scroll with deferDuring scrolling (upstream behavior)", async () => {
    const heights = range(60, () => 60);
    const handle = createRef<VirtualizerHandle>();
    const root = render(
      <Chat
        heights={heights}
        handle={handle}
        followEnd={false}
        deferDuring="scrolling"
      />,
    );
    const { viewport } = await getVirtualizer(root);
    await settle(viewport, heights);
    viewport.scrollTop = 1200;
    await delay(600);
    viewport.scrollTop -= 100; // a programmatic scroll
    await frames(2);
    heights[16]! += 50;
    rerender(
      root,
      <Chat
        heights={[...heights]}
        handle={handle}
        followEnd={false}
        deferDuring="scrolling"
      />,
    );
    await expect.poll(() => handle.current!.pendingJump).toBe(50);
    await expect
      .poll(() => handle.current!.pendingJump, { timeout: 3000 })
      .toBe(0);
  });

  it("does not defer a programmatic scroll with deferDuring gesture", async () => {
    const heights = range(60, () => 60);
    const handle = createRef<VirtualizerHandle>();
    const root = render(
      <Chat heights={heights} handle={handle} followEnd={false} />,
    );
    const { viewport } = await getVirtualizer(root);
    await settle(viewport, heights);
    viewport.scrollTop = 1200;
    await delay(600);
    viewport.scrollTop -= 100;
    await frames(2);
    const before = viewport.scrollTop;
    heights[16]! += 50;
    rerender(
      root,
      <Chat heights={[...heights]} handle={handle} followEnd={false} />,
    );
    await frames(2);
    expect(handle.current!.pendingJump).toBe(0);
    // Compensated at once
    expect(Math.abs(viewport.scrollTop - before - 50)).toBeLessThanOrEqual(1);
  });
});

describe("imperative scroll", () => {
  it("is not cancelled by a touch after it has finished", async () => {
    const heights = range(60, () => 60);
    const handle = createRef<VirtualizerHandle>();
    const scrollEnds: number[] = [];
    const root = render(
      <div style={{ height: VIEWPORT, overflowY: "auto" }}>
        <Virtualizer
          ref={handle}
          data={heights}
          onScrollEnd={() => scrollEnds.push(1)}
        >
          {(h, i) => (
            <div key={i} style={{ height: h }}>
              {i}
            </div>
          )}
        </Virtualizer>
      </div>,
    );
    const { viewport } = await getVirtualizer(root);
    handle.current!.scrollToIndex(30);
    await delay(800);
    const ends = scrollEnds.length;
    viewport.dispatchEvent(new Event("touchstart", { bubbles: true }));
    viewport.dispatchEvent(new Event("touchend", { bubbles: true }));
    await delay(400);
    // A touch without scrolling reports no scroll end
    expect(scrollEnds.length).toBe(ends);
  });
});
