import { useCallback, useEffect, useRef, useState } from "react";

export type AutoScrollState =
  | "IDLE"
  | "HOVER_DELAY"
  | "AUTO_SCROLLING"
  | "MANUAL_SCROLLING"
  | "COMPLETED";

export type UsePreviewAutoScrollOptions = {
  enabled: boolean;
  active?: boolean;
  hoverDelay?: number;
  speed?: number;
  minDuration?: number;
  maxDuration?: number;
  onAutoScrollStart?: () => void;
  onAutoScrollStop?: () => void;
  onStateChange?: (state: AutoScrollState) => void;
};

export const SCROLL_KEYS = new Set([
  "ArrowDown",
  "ArrowUp",
  "PageDown",
  "PageUp",
  "Home",
  "End",
  " ",
]);

/**
 * Pure transition helper for the preview scroll state machine so state rules
 * are deterministic and testable independently of DOM APIs.
 */
export function transitionScrollState(
  current: AutoScrollState,
  event:
    | "POINTER_ENTER"
    | "HOVER_ELAPSED"
    | "POINTER_LEAVE"
    | "MANUAL_INPUT"
    | "REACHED_END"
    | "DISABLE"
    | "RESET",
): AutoScrollState {
  if (event === "RESET") return "IDLE";
  if (event === "MANUAL_INPUT") return "MANUAL_SCROLLING";

  if (event === "DISABLE") {
    return current === "MANUAL_SCROLLING" || current === "COMPLETED" ? current : "IDLE";
  }

  switch (current) {
    case "IDLE":
      if (event === "POINTER_ENTER") return "HOVER_DELAY";
      return "IDLE";
    case "HOVER_DELAY":
      if (event === "HOVER_ELAPSED") return "AUTO_SCROLLING";
      if (event === "POINTER_LEAVE") return "IDLE";
      return "HOVER_DELAY";
    case "AUTO_SCROLLING":
      if (event === "POINTER_LEAVE") return "IDLE";
      if (event === "REACHED_END") return "COMPLETED";
      return "AUTO_SCROLLING";
    case "MANUAL_SCROLLING":
      return "MANUAL_SCROLLING";
    case "COMPLETED":
      return "COMPLETED";
  }
}

/**
 * Computes adaptive auto-scroll duration (ms) from actual scrollable height
 * and remaining scroll distance so short and very tall screenshots scroll at a
 * steady, readable speed.
 */
export function computeAdaptiveScrollDuration(
  maxScroll: number,
  remaining: number,
  speed = 175,
  minDuration = 4500,
  maxDuration = 42000,
): number {
  if (maxScroll <= 0 || remaining <= 0) return 0;
  const fullDuration = Math.min(Math.max((maxScroll / speed) * 1000, minDuration), maxDuration);
  const remainingRatio = Math.min(1, Math.max(0, remaining / maxScroll));
  return Math.max(1200, fullDuration * remainingRatio);
}

/**
 * SSR-safe hook to detect fine-pointer hover capability (desktop/laptop mice & trackpads)
 * and reduced-motion preference without hydration mismatches.
 */
export function usePreviewScrollCapabilities() {
  const [canHover, setCanHover] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setCanHover(hoverQuery.matches);
      setReducedMotion(motionQuery.matches);
    };

    update();
    hoverQuery.addEventListener("change", update);
    motionQuery.addEventListener("change", update);

    return () => {
      hoverQuery.removeEventListener("change", update);
      motionQuery.removeEventListener("change", update);
    };
  }, []);

  return { canHover, reducedMotion };
}

export function usePreviewAutoScroll(
  ref: React.RefObject<HTMLElement | null>,
  {
    enabled,
    active = true,
    hoverDelay = 1000,
    speed = 175,
    minDuration = 4500,
    maxDuration = 42000,
    onAutoScrollStart,
    onAutoScrollStop,
    onStateChange,
  }: UsePreviewAutoScrollOptions,
) {
  const stateRef = useRef<AutoScrollState>("IDLE");
  const hoverTimerRef = useRef<number | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const lastProgrammaticTopRef = useRef<number | null>(null);
  const ignoreNextZeroScrollRef = useRef(false);

  const onStartRef = useRef(onAutoScrollStart);
  const onStopRef = useRef(onAutoScrollStop);
  const onStateChangeRef = useRef(onStateChange);
  onStartRef.current = onAutoScrollStart;
  onStopRef.current = onAutoScrollStop;
  onStateChangeRef.current = onStateChange;

  const cancelTimersAndFrames = useCallback(() => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }

    if (animationFrameRef.current !== null) {
      window.cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }

    lastProgrammaticTopRef.current = null;
  }, []);

  const dispatchState = useCallback(
    (
      event:
        | "POINTER_ENTER"
        | "HOVER_ELAPSED"
        | "POINTER_LEAVE"
        | "MANUAL_INPUT"
        | "REACHED_END"
        | "DISABLE"
        | "RESET",
    ) => {
      const prev = stateRef.current;
      const next = transitionScrollState(prev, event);
      stateRef.current = next;

      if (prev === "AUTO_SCROLLING" && next !== "AUTO_SCROLLING") {
        onStopRef.current?.();
      } else if (prev !== "AUTO_SCROLLING" && next === "AUTO_SCROLLING") {
        onStartRef.current?.();
      }

      if (prev !== next) {
        onStateChangeRef.current?.(next);
      }

      return next;
    },
    [],
  );

  const stopAutoScroll = useCallback(() => {
    cancelTimersAndFrames();
    if (stateRef.current === "HOVER_DELAY" || stateRef.current === "AUTO_SCROLLING") {
      dispatchState("POINTER_LEAVE");
    }
  }, [cancelTimersAndFrames, dispatchState]);

  const markManualInteraction = useCallback(() => {
    cancelTimersAndFrames();
    dispatchState("MANUAL_INPUT");
  }, [cancelTimersAndFrames, dispatchState]);

  const resetPreview = useCallback(() => {
    cancelTimersAndFrames();
    dispatchState("RESET");
    const element = ref.current;
    if (element && element.scrollTop !== 0) {
      ignoreNextZeroScrollRef.current = true;
      element.scrollTop = 0;
    }
  }, [cancelTimersAndFrames, dispatchState, ref]);

  const beginAutoScroll = useCallback(() => {
    const element = ref.current;
    if (!enabled || !element || stateRef.current !== "HOVER_DELAY") return;

    const maxScroll = Math.max(0, element.scrollHeight - element.clientHeight);
    const startTop = element.scrollTop;
    const remaining = maxScroll - startTop;

    if (maxScroll <= 0 || remaining <= 2) {
      cancelTimersAndFrames();
      dispatchState("REACHED_END");
      return;
    }

    const boundedDuration = computeAdaptiveScrollDuration(
      maxScroll,
      remaining,
      speed,
      minDuration,
      maxDuration,
    );
    const startTime = performance.now();

    cancelTimersAndFrames();
    lastProgrammaticTopRef.current = startTop;
    const nextState = dispatchState("HOVER_ELAPSED");
    if (nextState !== "AUTO_SCROLLING") return;

    const tick = (timestamp: number) => {
      if (stateRef.current !== "AUTO_SCROLLING") {
        animationFrameRef.current = null;
        return;
      }

      const currentElement = ref.current;
      if (!currentElement) {
        cancelTimersAndFrames();
        dispatchState("DISABLE");
        return;
      }

      const currentMax = Math.max(0, currentElement.scrollHeight - currentElement.clientHeight);
      const progress = Math.min((timestamp - startTime) / boundedDuration, 1);
      // Smooth sine ease-in-out for natural reading cadence without abrupt starts or stops
      const easedProgress = -(Math.cos(Math.PI * progress) - 1) / 2;
      const nextTop = startTop + (currentMax - startTop) * easedProgress;

      lastProgrammaticTopRef.current = nextTop;
      currentElement.scrollTop = nextTop;

      if (progress < 1) {
        animationFrameRef.current = window.requestAnimationFrame(tick);
      } else {
        animationFrameRef.current = null;
        lastProgrammaticTopRef.current = null;
        dispatchState("REACHED_END");
      }
    };

    animationFrameRef.current = window.requestAnimationFrame(tick);
  }, [cancelTimersAndFrames, dispatchState, enabled, maxDuration, minDuration, ref, speed]);

  // If auto-scroll capability turns off (e.g. reduced motion or touch mode), stop cleanly without resetting scrollTop
  useEffect(() => {
    if (!enabled) {
      cancelTimersAndFrames();
      dispatchState("DISABLE");
    }
  }, [cancelTimersAndFrames, dispatchState, enabled]);

  // Detect any manual scroll (scrollbar drag, trackpad inertia, wheel, touch, keyboard) during animation
  useEffect(() => {
    if (!active || !enabled) return;
    const element = ref.current;
    if (!element) return;

    const handleNativeScroll = () => {
      if (ignoreNextZeroScrollRef.current) {
        ignoreNextZeroScrollRef.current = false;
        if (element.scrollTop === 0 && stateRef.current !== "AUTO_SCROLLING") {
          return;
        }
      }

      if (stateRef.current !== "AUTO_SCROLLING") {
        cancelTimersAndFrames();
        dispatchState("MANUAL_INPUT");
        return;
      }

      if (
        lastProgrammaticTopRef.current !== null &&
        Math.abs(element.scrollTop - lastProgrammaticTopRef.current) > 8
      ) {
        // Scrollbar drag or external scroll overtook the animation frame
        cancelTimersAndFrames();
        dispatchState("MANUAL_INPUT");
      }
    };

    element.addEventListener("scroll", handleNativeScroll, { passive: true });
    return () => {
      element.removeEventListener("scroll", handleNativeScroll);
    };
  }, [active, cancelTimersAndFrames, dispatchState, enabled, ref]);

  useEffect(() => {
    return () => {
      cancelTimersAndFrames();
    };
  }, [cancelTimersAndFrames]);

  const onPointerEnter = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (!enabled || event.pointerType !== "mouse" || stateRef.current !== "IDLE") {
        return;
      }

      cancelTimersAndFrames();
      const next = dispatchState("POINTER_ENTER");
      if (next !== "HOVER_DELAY") return;

      hoverTimerRef.current = window.setTimeout(() => {
        hoverTimerRef.current = null;
        beginAutoScroll();
      }, hoverDelay);
    },
    [beginAutoScroll, cancelTimersAndFrames, dispatchState, enabled, hoverDelay],
  );

  const onPointerLeave = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (!enabled || event.pointerType !== "mouse") return;
      // Pause animation/timer while preserving current scrollTop — never reset to 0
      stopAutoScroll();
    },
    [enabled, stopAutoScroll],
  );

  const onPointerDown = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (!enabled && event.pointerType !== "mouse") return;
      markManualInteraction();
    },
    [enabled, markManualInteraction],
  );

  const onWheel = useCallback(() => {
    if (!enabled) return;
    markManualInteraction();
  }, [enabled, markManualInteraction]);

  const onKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLElement>) => {
      if (!enabled) return;
      if (SCROLL_KEYS.has(event.key)) {
        markManualInteraction();
      }
    },
    [enabled, markManualInteraction],
  );

  return {
    onPointerEnter: enabled ? onPointerEnter : undefined,
    onPointerLeave: enabled ? onPointerLeave : undefined,
    onPointerDown: enabled ? onPointerDown : undefined,
    onWheel: enabled ? onWheel : undefined,
    onKeyDown: enabled ? onKeyDown : undefined,
    resetPreview,
    stopAutoScroll,
  };
}
