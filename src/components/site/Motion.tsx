import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * `armed` turns true after mount only for elements still below the fold, `seen` once they scroll in.
 * Nothing is hidden before scripts run, so content stays visible if they never do.
 */
function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [armed, setArmed] = useState(false);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined" || el.getBoundingClientRect().top < window.innerHeight * 0.92) {
      setSeen(true);
      return;
    }
    setArmed(true);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen, armed] as const;
}

/** Fades content up when it scrolls into view; `stagger` also cascades the items of a direct grid child. */
export function Reveal({ children, className, stagger }: { children: ReactNode; className?: string | undefined; stagger?: boolean }) {
  const [ref, seen, armed] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={cn(armed && "reveal", armed && stagger && "reveal-stagger", seen && "is-in", className)}>
      {children}
    </div>
  );
}

const NUMERIC = /^(\d{1,3}(?:\.\d{3})*|\d+)(?:,(\d+))?(%|x)?$/;

function formatId(n: number, decimals: number) {
  const [int = "0", dec] = n.toFixed(decimals).split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return dec ? `${grouped},${dec}` : grouped;
}

/** Counts up to an Indonesian-formatted figure ("1.842", "98,6%") when it enters view; other text renders as is. */
export function CountUp({ value }: { value: string }) {
  const [ref, seen] = useInView<HTMLSpanElement>();
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const m = NUMERIC.exec(value);
    if (!seen || !m) {
      setShown(value);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const decimals = m[2]?.length ?? 0;
    const target = Number(`${(m[1] ?? "0").replace(/\./g, "")}.${m[2] ?? "0"}`);
    const suffix = m[3] ?? "";
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1300);
      const eased = 1 - Math.pow(1 - p, 3);
      setShown(p === 1 ? value : formatId(target * eased, decimals) + suffix);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {shown}
    </span>
  );
}

/** Adds a ripple at the click point on any element carrying the `btn-press` class. */
export function ClickRipple() {
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      const el = e.target instanceof Element ? e.target.closest<HTMLElement>(".btn-press") : null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 2;
      const dot = document.createElement("span");
      dot.className = "ripple";
      dot.style.width = dot.style.height = `${size}px`;
      dot.style.left = `${e.clientX - r.left - size / 2}px`;
      dot.style.top = `${e.clientY - r.top - size / 2}px`;
      el.appendChild(dot);
      dot.addEventListener("animationend", () => dot.remove());
      window.setTimeout(() => dot.remove(), 900);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);
  return null;
}
