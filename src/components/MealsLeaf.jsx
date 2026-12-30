import { MEALS_ITEMS, MENU } from "../data";
import { usePinStep } from "../hooks";

const meals = MENU[0];
const PHOTO = meals.img;
const N = MEALS_ITEMS.length;

/* Where each dish sits in the 720x720 meals photo: [cx, cy, rx, ry].
   One group per entry in MEALS_ITEMS, served in that order. */
const SERVE = [
  [[342, 378, 172, 162, "rice"]],
  [[78, 300, 63, 63]],
  [[505, 505, 66, 66, "rasam"]],
  [[230, 155, 60, 60], [335, 125, 50, 50]],
  [[78, 430, 62, 62], [628, 345, 62, 62]],
  [[117, 190, 61, 61], [527, 180, 60, 60], [612, 238, 52, 52]],
  [[640, 480, 66, 66], [438, 140, 52, 52]],
  [[192, 582, 116, 116], [420, 608, 66, 66]],
];

const LEAF_PATH =
  "M8 150Q90 112 180 100T480 76Q560 70 590 82Q650 120 664 160Q700 280 700 400T688 700Q500 690 300 668Q200 660 140 640T30 600Q18 480 15 330T8 150Z";

const Dish = ({ shape, on, delay }) => {
  const [cx, cy, rx, ry, kind] = shape;
  const id = `dish-${cx}-${cy}`;
  return (
    <g
      className={`sv ${on ? "on" : ""}`}
      style={{ transformBox: "view-box", transformOrigin: `${cx}px ${cy}px`, transitionDelay: on ? `${delay}ms` : "0ms" }}
    >
      {kind !== "rice" && <ellipse cx={cx + 3} cy={cy + 9} rx={rx} ry={ry} fill="#0b2616" opacity=".4" filter="url(#dish-shadow)" />}
      {kind === "rice" ? (
        <mask id={id}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="url(#feather)" />
          <circle cx="505" cy="505" r="74" />
          <circle cx="192" cy="582" r="122" />
        </mask>
      ) : (
        <clipPath id={id}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} />
          {kind === "rasam" && <path d="M528 512l22-22 78 104-30 22Z" />}
        </clipPath>
      )}
      <image href={PHOTO} width="720" height="720" {...(kind === "rice" ? { mask: `url(#${id})` } : { clipPath: `url(#${id})` })} />
    </g>
  );
};

const Leaf = ({ step }) => (
  <svg viewBox="0 0 720 720" className="w-full h-auto block" role="img" aria-label="Unlimited meals being served on a banana leaf">
    <defs>
      <linearGradient id="leaf-fill" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#6fb13c" />
        <stop offset=".5" stopColor="#4c962f" />
        <stop offset="1" stopColor="#3b8129" />
      </linearGradient>
      <radialGradient id="feather">
        <stop offset=".8" stopColor="#fff" />
        <stop offset="1" stopColor="#000" />
      </radialGradient>
      <radialGradient id="leaf-shade">
        <stop offset=".55" stopColor="#0b2616" stopOpacity="0" />
        <stop offset="1" stopColor="#0b2616" stopOpacity=".35" />
      </radialGradient>
      <filter id="dish-shadow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="7" />
      </filter>
      <pattern id="wood" width="720" height="118" patternUnits="userSpaceOnUse">
        <rect width="720" height="118" fill="#4b3423" />
        <path d="M0 2h720M0 116h720" stroke="#2c1d12" strokeWidth="3" />
        <path d="M0 34q180 9 360 0t360 0M0 78q180-8 360 0t360 0" fill="none" stroke="#5d432e" strokeWidth="2" opacity=".7" />
      </pattern>
      <pattern id="veins" width="11" height="720" patternUnits="userSpaceOnUse" patternTransform="skewX(-4)">
        <path d="M2 0v720" stroke="#9fd166" strokeWidth="1.2" opacity=".4" />
        <path d="M7.5 0v720" stroke="#2f6f22" strokeWidth="1" opacity=".35" />
      </pattern>
      <clipPath id="leaf-clip">
        <path d={LEAF_PATH} />
      </clipPath>
    </defs>

    <rect width="720" height="720" fill="url(#wood)" />
    <path d={LEAF_PATH} fill="#1c120a" opacity=".5" transform="translate(6 12)" filter="url(#dish-shadow)" />
    <path d={LEAF_PATH} fill="url(#leaf-fill)" />
    <g clipPath="url(#leaf-clip)">
      <rect width="720" height="720" fill="url(#veins)" />
      <rect width="720" height="720" fill="url(#leaf-shade)" />
      <path d="M0 392Q340 378 720 362" fill="none" stroke="#2f6f22" strokeWidth="9" opacity=".5" />
      <path d="M0 390Q340 376 720 360" fill="none" stroke="#c5de78" strokeWidth="4.5" />
    </g>

    {SERVE.map((group, i) =>
      group.map((shape, j) => <Dish key={`${shape[0]}-${shape[1]}`} shape={shape} on={i < step} delay={j * 140} />)
    )}

    {/* finish on the real photo */}
    <image href={PHOTO} width="720" height="720" className="transition-opacity duration-700" style={{ opacity: step > N ? 1 : 0 }} />

    <g className="aavi" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" style={{ opacity: step > 0 ? 0.75 : 0 }}>
      <path d="M300 244c-12-16 12-26 0-46" />
      <path d="M345 236c-12-18 12-28 0-52" />
      <path d="M390 244c-12-16 12-26 0-46" />
    </g>
  </svg>
);

export default function MealsLeaf({ qty, add }) {
  // 0 = empty leaf, 1..N = that many dishes served, N + 1 = the finished meal
  const [track, step] = usePinStep(N + 1);
  const serving = step === 0 ? "An empty leaf" : step > N ? "Lunch is served" : MEALS_ITEMS[step - 1];

  return (
    <section id="meals" ref={track} data-scroll="pin" style={{ "--len": "280vh" }} className="pin-track bg-leaf-100 dark:bg-leaf-950 border-y border-line">
      <div className="pin-stage flex items-center">
        <div className="absolute inset-x-0 top-0 h-1 bg-leaf-800/15">
          <div className="progress h-full bg-leaf-600" style={{ "--scroll": "var(--p)" }} />
        </div>

        <div className="wrap grid md:grid-cols-2 gap-4 md:gap-10 lg:gap-14 items-center w-full">
          <div className="pin-media leaf-scale rounded-[1.25rem] md:rounded-[2rem] overflow-hidden shadow-2xl ring-4 ring-leaf-950/80 w-full mx-auto max-w-[min(540px,34svh)] md:max-w-[min(540px,70svh)]">
            <Leaf step={step} />
          </div>

          <div>
            <p className="kicker text-base md:text-lg">Lunch · Unlimited · ₹{meals.price}</p>
            <h2 className="font-display font-extrabold text-2xl md:text-4xl lg:text-5xl leading-[1.05]">Served on a banana leaf.</h2>

            <div className="flex items-end gap-3 md:gap-4 mt-3 md:mt-7 h-11 md:h-16 lg:h-20 overflow-hidden" aria-live="polite">
              <span className="font-display font-extrabold text-4xl md:text-6xl lg:text-7xl leading-none text-leaf-800/25 dark:text-leaf-400/30 tabular-nums">
                {String(Math.min(step, N)).padStart(2, "0")}
              </span>
              <span key={serving} className="serve-name font-display font-extrabold text-2xl md:text-4xl lg:text-5xl leading-none text-accent pb-0.5 md:pb-1 whitespace-nowrap">
                {serving}
              </span>
            </div>

            <ol className="flex flex-wrap gap-1 md:gap-2 mt-3 md:mt-6">
              {MEALS_ITEMS.map((name, i) => (
                <li
                  key={name}
                  className={`px-2.5 md:px-4 py-0.5 md:py-1.5 rounded-full font-display font-semibold text-xs md:text-base border-2 transition-all duration-300 ${
                    i < step ? "bg-leaf-800 border-leaf-800 text-white" : "border-leaf-800/25 dark:border-leaf-400/30 text-muted"
                  } ${i === step - 1 ? "md:scale-110" : ""}`}
                >
                  {name}
                </li>
              ))}
            </ol>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-4 md:mt-8">
              <button onClick={() => add(meals.id, 1)} className="btn-leaf !py-2.5 md:!py-3 md:text-lg">
                {qty ? `Add one more (${qty} in order)` : "Add meals to order"}
              </button>
              {step === 0 && (
                <span className="pin-hint flex items-center gap-2 text-sm font-semibold text-muted">
                  <svg className="nudge" width="14" height="20" viewBox="0 0 18 26" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 2v20M2 15l7 7 7-7" /></svg>
                  Keep scrolling, we'll serve
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
