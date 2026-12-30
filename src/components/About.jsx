import { CATS, MENU, REVIEWS } from "../data";
import { Reveal, ScrubWords } from "./ui";

const prices = MENU.map((m) => m.price);

const POINTS = [
  ["Clean, always", "The kitchen and the tables are kept clean, every day."],
  ["Easy on the pocket", `From a ₹${Math.min(...prices)} tea to a ₹${Math.max(...prices)} mutton biryani.`],
  ["No long wait", "Your food reaches the table hot, soon after you order."],
  ["Bring the family", "There is room for everyone to sit and eat together."],
];

const WORDS = CATS.slice(1);
const TILT = ["-rotate-1", "rotate-1", "-rotate-[0.5deg]"];

/* Two rows of huge outlined words that slide in opposite directions with the scroll */
const WordBand = () => (
  <div data-scroll className="overflow-hidden py-10 font-display font-extrabold uppercase select-none" aria-hidden="true">
    {[["-28%", 0], ["28%", "-28%"]].map(([shift, offset], row) => (
      <div key={shift} style={{ marginLeft: offset }}>
        <div className="band-text" style={{ "--shift": shift }}>
          {[...WORDS, ...WORDS, ...WORDS].map((w, i) => (
            <span key={i}>{(i + row) % 3 === 0 ? <b>{w}</b> : w} · </span>
          ))}
        </div>
      </div>
    ))}
  </div>
);

export default function About() {
  return (
    <>
      <WordBand />
      <section id="about" className="wrap pb-16 sm:pb-20 pt-6">
        <Reveal>
          <p className="kicker">About us</p>
          <ScrubWords className="h2 max-w-2xl" text="Home-style food, hotel taste." />
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 mt-10">
          {POINTS.map(([title, text], i) => (
            <Reveal key={title} delay={i * 90} className="group border-t-4 border-manjal pt-4 relative">
              <span className="absolute -top-1 left-0 h-1 w-0 bg-leaf-600 transition-all duration-500 group-hover:w-full" />
              <h3 className="font-display font-bold text-2xl leading-tight">{title}</h3>
              <p className="text-muted mt-1.5">{text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20">
          <p className="kicker">From our customers</p>
          <ScrubWords className="h2" text="What people say" />
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8 mt-10">
          {REVIEWS.map((r, i) => (
            <div key={r.n}>
              {/* the slot the bill prints out of */}
              <div className="h-3 rounded-full bg-leaf-950 dark:bg-black shadow-inner mx-2 relative z-10" />
              <Reveal delay={i * 220} className="!opacity-100 !transform-none px-2">
                <div className="print">
                <figure className={`slip relative bg-card px-6 pt-7 pb-6 shadow-md ${TILT[i % TILT.length]} hover:rotate-0 transition-transform`}>
                  <p className="font-display font-bold text-xs tracking-[0.2em] text-muted uppercase border-b border-dashed border-line pb-2 mb-3">
                    Eswaran Restaurant
                  </p>
                  <blockquote className="text-lg leading-relaxed">“{r.t}”</blockquote>
                  <figcaption className="mt-4 pt-3 border-t border-dashed border-line font-display font-bold text-accent text-lg">
                    {r.n}
                  </figcaption>
                </figure>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
