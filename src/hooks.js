import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import { HOURS, MENU, fmtTime } from "./data";

/* ---------- cart (saved in localStorage) ---------- */
const KEY = "eswaran-cart";
const validIds = new Set(MENU.map((m) => String(m.id)));

const load = () => {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY)) || {};
    return Object.fromEntries(
      Object.entries(raw).filter(([id, q]) => validIds.has(id) && Number.isInteger(q) && q > 0)
    );
  } catch {
    return {};
  }
};

const reducer = (cart, a) => {
  if (a.type === "clear") return {};
  const qty = Math.max(0, (cart[a.id] || 0) + a.by);
  const { [a.id]: _, ...rest } = cart;
  return qty ? { ...rest, [a.id]: qty } : rest;
};

export const useCart = () => {
  const [cart, dispatch] = useReducer(reducer, undefined, load);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(cart));
    } catch {
      /* private mode: cart just won't persist */
    }
  }, [cart]);
  const add = useCallback((id, by) => dispatch({ type: "add", id, by }), []);
  const clear = useCallback(() => dispatch({ type: "clear" }), []);
  return { cart, add, clear };
};

/* ---------- is the restaurant open right now? (India time) ---------- */
const mins = ([h, m]) => h * 60 + m;

const istMinutes = () => {
  const [h, m] = new Date()
    .toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false })
    .split(":")
    .map(Number);
  return (h % 24) * 60 + m;
};

export const getStatus = (now = istMinutes()) => {
  const current = HOURS.find((s) => now >= mins(s.open) && now < mins(s.close));
  if (current) return { now, open: true, session: current.name, text: `Open now · ${current.name} till ${fmtTime(current.close)}` };
  const next = HOURS.find((s) => now < mins(s.open));
  return next
    ? { now, open: false, session: next.name, text: `Closed now · ${next.name} from ${fmtTime(next.open)}` }
    : { now, open: false, session: HOURS[0].name, text: `Closed for today · Opens ${fmtTime(HOURS[0].open)} tomorrow` };
};

export const useOpenStatus = () => {
  const [status, setStatus] = useState(getStatus);
  useEffect(() => {
    const t = setInterval(() => setStatus(getStatus()), 60_000);
    return () => clearInterval(t);
  }, []);
  return status;
};

/* ---------- true once the element scrolls into view ---------- */
export const useInView = (options) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const once = options?.once ?? true;
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return setInView(true);
    const io = new IntersectionObserver(
      ([e]) => {
        setInView(e.isIntersecting);
        if (e.isIntersecting && once) io.disconnect();
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once]);
  return [ref, inView];
};

export const prefersReducedMotion = () =>
  typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- scroll effects ----------
   --scroll on <html> is the whole-page progress. Every [data-scroll] element gets --p (0..1):
     data-scroll          while the element crosses the viewport (bottom edge in -> top edge out)
     data-scroll="exit"   while it scrolls away under the navbar
     data-scroll="pin"    while a tall track scrolls past its sticky child */
export const NAV_H = 68;

/* Must match the (max-height: 600px) rule on .pin-track in index.css */
const pinDisabled = () => prefersReducedMotion() || matchMedia("(max-height: 600px)").matches;

export const scrollProgress = (el, mode) => {
  const r = el.getBoundingClientRect();
  const vh = innerHeight;
  if (mode === "pin" && pinDisabled()) return 1; // not pinned on this screen: show the finished state
  const raw =
    mode === "pin" ? (NAV_H - r.top) / Math.max(1, r.height - (vh - NAV_H))
    : mode === "exit" ? (NAV_H - r.top) / r.height
    : (vh - r.top) / (vh + r.height);
  return Math.min(1, Math.max(0, raw));
};

export const useScrollFx = () => {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const root = document.documentElement;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = root.scrollHeight - innerHeight;
      root.style.setProperty("--scroll", max > 0 ? (scrollY / max).toFixed(4) : "0");
      for (const el of document.querySelectorAll("[data-scroll]")) {
        el.style.setProperty("--p", scrollProgress(el, el.dataset.scroll).toFixed(4));
      }
    };
    const onScroll = () => (frame ||= requestAnimationFrame(update));
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
};

/* ---------- number that counts up once `run` is true ---------- */
export const useCountUp = (target, run, ms = 1100) => {
  const [n, setN] = useState(() => (prefersReducedMotion() ? target : 0));
  useEffect(() => {
    if (!run || prefersReducedMotion()) return;
    let frame;
    const start = performance.now();
    const tick = (t) => {
      const k = Math.min(1, (t - start) / ms);
      setN(Math.round(target * (1 - (1 - k) ** 3)));
      if (k < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, run, ms]);
  return n;
};

/* ---------- a pinned track's progress as React state, quantised into `steps` so it re-renders rarely ---------- */
export const usePinStep = (steps) => {
  const ref = useRef(null);
  const [step, setStep] = useState(() => (prefersReducedMotion() ? steps : 0));
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (ref.current) setStep(Math.min(steps, Math.floor(scrollProgress(ref.current, "pin") * (steps + 1.2))));
    };
    const onScroll = () => (frame ||= requestAnimationFrame(update));
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [steps]);
  return [ref, step];
};
