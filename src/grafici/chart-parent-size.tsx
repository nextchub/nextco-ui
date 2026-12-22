"use client";

import {
  type CSSProperties,
  type ReactNode,
  type RefObject,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

/** `useLayoutEffect` in the browser, `useEffect` on the server (no SSR warning). */
export const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export interface ElementSize {
  width: number;
  height: number;
}

const ZERO_SIZE: ElementSize = { width: 0, height: 0 };

/**
 * Layout size of `element`, unaffected by CSS transforms. Fractional like
 * `ResizeObserver`'s `contentRect`, so the observer's first notification
 * matches and doesn't trigger a second render.
 */
function readElementSize(element: HTMLElement): ElementSize {
  const style = getComputedStyle(element);
  const width = Number.parseFloat(style.width);
  const height = Number.parseFloat(style.height);
  return {
    width: Number.isFinite(width) ? width : element.clientWidth,
    height: Number.isFinite(height) ? height : element.clientHeight,
  };
}

export interface ElementSizeOptions {
  /**
   * - `"layout"` (default): measure in a layout effect so the sized render
   *   commits before the first paint; while the width keeps changing the drawn
   *   SVG is stretched, then redrawn once (see `stretchSvgs`).
   * - `"observer"`: visx `useParentSize` timing, for charts whose enter
   *   motion was tuned on it. Stays 0×0 until the observer's first
   *   notification (applied in the next animation frame), reads the
   *   content-box size (`contentRect`), and debounces like visx: the first
   *   change applies at once, later ones once `debounceTime` passes without
   *   another.
   */
  timing?: "layout" | "observer";
  /** nextco-ui: while stretching, scale the height too (content-sized charts). */
  stretchHeight?: boolean;
}

// nextco-ui: mentre la larghezza cambia (menù che si apre, finestra trascinata) il disegno già fatto si allunga
// insieme alla scheda; si ridisegna una volta sola, quando la larghezza è ferma da REDRAW_DELAY ms.
const REDRAW_DELAY = 100;

function stretchSvgs(element: HTMLElement, from: number, to: number, stretchHeight: boolean) {
  for (const svg of element.querySelectorAll("svg")) {
    const width = Number(svg.getAttribute("width"));
    const height = Number(svg.getAttribute("height"));
    if (width !== from || !height) {
      continue;
    }
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.setAttribute("preserveAspectRatio", "none");
    svg.setAttribute("data-stretched", "");
    svg.style.width = `${to}px`;
    if (stretchHeight) {
      svg.style.height = `${(height * to) / from}px`;
    }
  }
}

function unstretchSvgs(element: HTMLElement) {
  for (const svg of element.querySelectorAll<SVGSVGElement>("svg[data-stretched]")) {
    for (const name of ["viewBox", "preserveAspectRatio", "data-stretched"]) {
      svg.removeAttribute(name);
    }
    svg.style.width = "";
    svg.style.height = "";
  }
}

const sameSize = (a: ElementSize, b: ElementSize) =>
  a.width === b.width && a.height === b.height;

/**
 * visx `debounce(fn, wait, { leading: true })`: fires on the first call, then
 * once more with the latest argument `wait` ms after the last call (only if
 * there were calls after the leading one).
 */
function leadingDebounce<A>(fn: (arg: A) => void, wait: number) {
  let timeout: ReturnType<typeof setTimeout> | undefined;
  let pending: { arg: A } | null = null;
  const debounced = (arg: A) => {
    if (timeout === undefined) {
      fn(arg);
      pending = null;
    } else {
      pending = { arg };
    }
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      timeout = undefined;
      if (pending !== null) {
        fn(pending.arg);
        pending = null;
      }
    }, wait);
  };
  debounced.cancel = () => {
    clearTimeout(timeout);
    timeout = undefined;
    pending = null;
  };
  return debounced;
}

/**
 * Tracks an element's size. The first measurement happens in a layout effect,
 * so the sized render commits before the browser paints its first frame
 * (no blank frame while a `ResizeObserver` round-trips). Later changes come
 * from a `ResizeObserver`: the SVG is stretched until the width settles, then
 * redrawn. `timing: "observer"` keeps visx `useParentSize`
 * behaviour instead (see {@link ElementSizeOptions}).
 */
export function useElementSize<T extends HTMLElement>(
  ref: RefObject<T | null>,
  debounceTime = 0,
  { timing = "layout", stretchHeight = false }: ElementSizeOptions = {}
): ElementSize {
  const [size, setSize] = useState<ElementSize>(ZERO_SIZE);

  // visx useParentSize: passive effect, rAF-deferred observer callbacks.
  useEffect(() => {
    const element = ref.current;
    if (
      timing !== "observer" ||
      !element ||
      typeof ResizeObserver === "undefined"
    ) {
      return;
    }
    const resize = leadingDebounce<ElementSize>((next) => {
      setSize((prev) => (sameSize(prev, next) ? prev : next));
    }, debounceTime);
    let frame = 0;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        frame = requestAnimationFrame(() => resize({ width, height }));
      }
    });
    observer.observe(element);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.cancel();
    };
  }, [ref, debounceTime, timing]);

  useIsomorphicLayoutEffect(() => {
    const element = ref.current;
    if (timing !== "layout" || !element) {
      return;
    }
    let drawn = ZERO_SIZE;
    const apply = () => {
      const next = readElementSize(element);
      if (sameSize(drawn, next)) {
        unstretchSvgs(element);
        return;
      }
      drawn = next;
      setSize(next);
    };
    apply();

    if (typeof ResizeObserver === "undefined") {
      return;
    }
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const observer = new ResizeObserver(() => {
      const { width } = readElementSize(element);
      if (timeout === undefined && (drawn.width === 0 || width === drawn.width)) {
        apply();
        return;
      }
      stretchSvgs(element, drawn.width, width, stretchHeight);
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        timeout = undefined;
        apply();
      }, REDRAW_DELAY);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      clearTimeout(timeout);
    };
  }, [ref, timing, stretchHeight]);

  // nextco-ui: il disegno nuovo prende il posto di quello allungato prima che il browser lo mostri
  useIsomorphicLayoutEffect(() => {
    if (ref.current) {
      unstretchSvgs(ref.current);
    }
  }, [ref, size]);

  return size;
}

export interface ChartParentSizeProps {
  children: (size: { width: number; height: number }) => ReactNode;
  className?: string;
  debounceTime?: number;
  style?: CSSProperties;
}

/**
 * Drop-in for visx `<ParentSize>` without its `overflow: hidden` measuring
 * layer, so tooltips, markers, and strokes at the chart edge aren't clipped.
 * Measures before first paint (see {@link useElementSize}).
 */
export function ParentSize({
  children,
  className,
  debounceTime,
  style,
}: ChartParentSizeProps) {
  const parentRef = useRef<HTMLDivElement>(null);
  const { width, height } = useElementSize(parentRef, debounceTime ?? 300);
  return (
    <div
      className={className}
      style={{ position: "relative", width: "100%", height: "100%", ...style }}
    >
      <div ref={parentRef} style={{ position: "absolute", inset: 0 }}>
        {children({ width, height })}
      </div>
    </div>
  );
}
