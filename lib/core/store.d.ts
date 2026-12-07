/**
 * Why following the end was turned on or off.
 * - `gesture`: the user scrolled away from the end
 * - `native`: something else scrolled away from the end (e.g. keyboard, scrollbar, a script writing the offset)
 * - `end`: a scroll reached the end
 * - `api`: an imperative scroll or a prop change
 */
export type FollowEndReason = "gesture" | "native" | "end" | "api";
