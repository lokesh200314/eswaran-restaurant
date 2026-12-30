import { useEffect, useRef, useState } from "react";
import { HOURS, MENU, fmtTime, telLink } from "../data";
import { prefersReducedMotion, useCountUp } from "../hooks";
import { ArrowIcon, PhoneIcon, StatusPill } from "./ui";

const meals = MENU[0];
const tickerText = MENU.map((m) => `${m.name} ₹${m.price}`);
const SLIDES = [MENU[0], MENU[2], MENU[4], MENU[5], MENU[6]]; // dishes shown one after another on the plate
const SLIDE_MS = 3000;

/* Mango leaves and marigolds strung across the entrance */
const Thoranam = () => (
  <div className="relative h-14 sm:h-16 overflow-hidden" aria-hidden="true">
    <div className="absolute inset-x-0 top-0 h-1.5 bg-manjal-dark" />
    <div className="thoranam absolute -inset-x-3 top-1 flex justify-between">
      {Array.from({ length: 31 }, (_, i) => {
        const style = { animationDelay: `${(i % 7) * -0.37}s`, animationDuration: `${2.2 + (i % 5) * 0.25}s` };
        const hide = i > 22 ? "hidden lg:block" : i > 14 ? "hidden md:block" : "";
        return i % 2 ? (
          <svg key={i} style={style} className={`w-5 sm:w-6 shrink-0 ${hide}`} viewBox="0 0 24 30">
            <path d="M12 0v8" stroke="#c98a00" strokeWidth="1.5" />
            <circle cx="12" cy="17" r="9" fill="#f4b41a" />
            <circle cx="12" cy="17" r="5.5" fill="#ff9d0a" />
            <circle cx="12" cy="17" r="2.2" fill="#e06c00" />
          </svg>
        ) : (
          <svg key={i} style={style} className={`w-5 sm:w-6 shrink-0 ${hide}`} viewBox="0 0 24 60">
            <path d="M12 0C22 14 22 38 12 58C2 38 2 14 12 0Z" fill={i % 4 ? "#58b04a" : "#3f9a4a"} />
            <path d="M12 4v48" stroke="#174a2c" strokeWidth="1.2" opacity=".6" />
          </svg>
        );
      })}
    </div>
  </div>
);

const Ticker = () => (
  <div className="ticker relative bg-manjal text-leaf-950 overflow-hidden border-y-2 border-leaf-950/80" aria-label="Menu prices">
    <div className="ticker-track flex w-max font-display font-bold text-lg py-2.5">
      {[0, 1].map((copy) => (
        <ul key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
          {tickerText.map((t) => (
            <li key={t} className="flex items-center whitespace-nowrap">
              <span className="px-5">{t}</span>
              <span className="w-2 h-2 rounded-full bg-kumkum" />
            </li>
          ))}
        </ul>
      ))}
    </div>
  </div>
);

/* Curry leaves and peppercorns drifting up, like aroma from the kitchen */
const DRIFT = [[8, 12, 30, 0], [22, 16, -40, 3], [41, 13, 50, 6], [58, 18, -30, 1.5], [73, 14, 40, 8], [90, 17, -50, 4.5], [34, 20, 20, 10]];
const Drift = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
    {DRIFT.map(([left, t, dx, d], i) => (
      <svg key={left} className="drift absolute bottom-16 w-5 h-5" style={{ left: `${left}%`, "--t": `${t}s`, "--dx": `${dx}px`, "--d": `${d}s` }} viewBox="0 0 20 20">
        {i % 3 === 2 ? <circle cx="10" cy="10" r="4" fill="#f4b41a" /> : <path d="M10 1C16 6 16 14 10 19C4 14 4 6 10 1Z" fill="#7cc46a" />}
      </svg>
    ))}
  </div>
);

export default function Hero({ status, ready }) {
  const plate = useRef(null);
  const price = useCountUp(meals.price, ready);
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const dish = SLIDES[slide];

  // auto-advance; restarts whenever the slide changes, so a manual pick gets its full time
  useEffect(() => {
    if (!ready || paused || prefersReducedMotion()) return;
    const t = setTimeout(() => setSlide((i) => (i + 1) % SLIDES.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [slide, ready, paused]);

  const onMove = (e) => {
    if (e.pointerType !== "mouse" || !plate.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    plate.current.style.setProperty("--py", `${(((e.clientX - r.left) / r.width - 0.5) * 14).toFixed(2)}deg`);
    plate.current.style.setProperty("--px", `${((0.5 - (e.clientY - r.top) / r.height) * 10).toFixed(2)}deg`);
  };

  const facts = [
    [`₹${price}`, "Unlimited meals"],
    [fmtTime(HOURS[0].open), "Opens every morning"],
    ["7 days", "Open all week"],
  ];

  return (
    <header id="top" data-scroll="exit" onPointerMove={onMove} className={`ilai-bg relative text-white overflow-hidden ${ready ? "ready" : ""}`}>
      <Thoranam />
      <Drift />
      <div className="wrap relative grid lg:grid-cols-[1.05fr_.95fr] gap-14 lg:gap-6 items-center pt-6 pb-14 sm:pb-16 lg:min-h-[calc(100svh-68px-64px-52px)]">
        <div className="hero-copy">
          <div className="hero-in">
            <StatusPill status={status} className="bg-white/10 border border-white/25" />
          </div>

          <h1 className="mt-6">
            <span className="hero-in block font-display font-semibold text-manjal text-2xl sm:text-3xl" style={{ "--d": "100ms" }} lang="ta">
              ஈஸ்வரன் உணவகம்
            </span>
            <span className="block font-display font-extrabold text-[3.4rem] sm:text-7xl lg:text-[5.2rem] leading-[0.95] mt-2">
              <span className="rise"><span style={{ "--d": "200ms" }}>Come,</span></span>
              <span className="rise"><span style={{ "--d": "330ms" }}>let's eat!</span></span>
              <svg className="block w-[5.2em] max-w-full h-[0.22em] -mt-1" viewBox="0 0 300 22" preserveAspectRatio="none" fill="none" aria-hidden="true">
                <path className="scribble" d="M4 14C60 4 110 4 150 11S250 18 296 6" stroke="#f4b41a" strokeWidth="6" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="hero-in mt-6 max-w-lg text-lg text-white/85 leading-relaxed" style={{ "--d": "520ms" }}>
            Idli and pongal in the morning. Unlimited meals for lunch. Biryani, parotta with salna, and filter coffee.
            Veg and non-veg. On GH Road, next to the Indian Petrol Bunk.
          </p>

          <div className="hero-in mt-8 flex flex-wrap gap-3" style={{ "--d": "640ms" }}>
            <a href="#menu" className="btn-manjal !px-5 sm:!px-6">See the menu <ArrowIcon /></a>
            <a href={telLink} className="btn-ghost !px-5 sm:!px-6"><PhoneIcon /> Call us</a>
          </div>

          <dl className="hero-in mt-10 grid grid-cols-3 max-w-md divide-x divide-white/20 border-t border-white/20 pt-6" style={{ "--d": "760ms" }}>
            {facts.map(([big, small]) => (
              <div key={small} className="px-2.5 sm:px-3 first:pl-0">
                <dt className="font-display font-extrabold text-xl min-[400px]:text-2xl sm:text-3xl text-manjal tabular-nums whitespace-nowrap">{big}</dt>
                <dd className="text-[0.8rem] sm:text-sm leading-snug text-white/75">{small}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Plate slider: the dish on the plate changes every few seconds */}
        <div
          className="plate-in relative mx-auto w-full max-w-[260px] sm:max-w-[400px] lg:max-w-[450px]"
          onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
          onPointerLeave={() => setPaused(false)}
        >
          <div className="relative aspect-square">
            <div className="hero-plate absolute inset-0">
              <div ref={plate} className="plate-tilt absolute inset-0">
                <div className="ring-spin absolute inset-0 rounded-full border-[3px] border-dashed border-manjal/70" />
                <div className="absolute inset-3 sm:inset-4 rounded-full overflow-hidden bg-leaf-900 shadow-[0_30px_60px_-15px_rgb(0_0_0/0.6)] ring-4 ring-leaf-950/60">
                  {SLIDES.map((d, i) => (
                    <img
                      key={d.id}
                      src={d.img}
                      alt={i === slide ? d.name : ""}
                      width="720"
                      height="720"
                      loading={i ? "lazy" : "eager"}
                      fetchpriority={i ? undefined : "high"}
                      className={`slide absolute inset-0 w-full h-full object-cover ${i === slide ? "on" : ""}`}
                    />
                  ))}
                </div>

                <svg className="aavi absolute left-1/2 -translate-x-1/2 -top-8 w-24 h-24 pointer-events-none" viewBox="0 0 100 100" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" aria-hidden="true">
                  <path d="M30 90c-10-14 10-22 0-40" />
                  <path d="M50 90c-10-16 10-26 0-48" />
                  <path d="M70 90c-10-14 10-22 0-40" />
                </svg>
              </div>
            </div>

            {/* price of the dish on the plate */}
            <div className="hero-sticker absolute inset-0 pointer-events-none z-10">
              <a href="#menu" className="sticker pointer-events-auto absolute -left-2 sm:-left-8 -bottom-5 sm:bottom-2 z-10">
                <span key={dish.id} className="bump grid place-content-center text-center w-28 h-28 sm:w-36 sm:h-36 px-3 rounded-full bg-manjal text-leaf-950 shadow-xl ring-4 ring-leaf-950 outline outline-1 outline-leaf-950/40 -outline-offset-[7px]">
                  <b className="font-display font-extrabold text-3xl sm:text-4xl leading-none tabular-nums">
                    <small className="text-[0.6em] font-bold align-[0.25em] mr-0.5">₹</small>{dish.price}
                  </b>
                  <span className="font-bold uppercase tracking-wide text-[0.55rem] sm:text-[0.7rem] leading-tight mt-1.5">{dish.name}</span>
                </span>
              </a>
            </div>
          </div>

          <div className="relative z-10 flex justify-center gap-2 mt-8 sm:mt-7" role="tablist" aria-label="Dishes">
            {SLIDES.map((d, i) => (
              <button
                key={d.id}
                role="tab"
                aria-selected={i === slide}
                aria-label={d.name}
                onClick={() => setSlide(i)}
                className={`slide-dot h-2.5 rounded-full transition-all duration-300 ${i === slide ? "w-8 bg-manjal" : "w-2.5 bg-white/40 hover:bg-white/70"}`}
              />
            ))}
          </div>
        </div>
      </div>
      <a href="#menu" className="hero-in hidden lg:flex absolute left-1/2 -translate-x-1/2 bottom-[68px] flex-col items-center gap-1 text-xs font-semibold tracking-[0.2em] uppercase text-white/70 hover:text-white" style={{ "--d": "1200ms" }}>
        Scroll
        <svg className="nudge" width="18" height="26" viewBox="0 0 18 26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 2v20M2 15l7 7 7-7" /></svg>
      </a>
      <Ticker />
    </header>
  );
}
