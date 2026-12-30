import { memo, useMemo, useRef, useState } from "react";
import { CATS, MENU } from "../data";
import { flyToCart, thumb, tilt } from "../fx";
import { Reveal, ScrubWords } from "./ui";

const QtyControl = ({ qty, onAdd, onRemove, name }) =>
  qty ? (
    <div className="flex items-center justify-between gap-1 bg-leaf-800 text-white rounded-full p-1 w-full sm:w-28">
      <button onClick={onRemove} aria-label={`One less ${name}`} className="w-8 h-8 rounded-full bg-white/15 text-lg font-bold hover:bg-white/25 active:scale-90 transition-transform">−</button>
      <b key={qty} className="bump font-display text-base tabular-nums">{qty}</b>
      <button onClick={onAdd} aria-label={`One more ${name}`} className="w-8 h-8 rounded-full bg-manjal text-leaf-950 text-lg font-bold hover:bg-[#ffc533] active:scale-90 transition-transform">+</button>
    </div>
  ) : (
    <button onClick={onAdd} aria-label={`Add ${name}`} className="w-full sm:w-28 h-10 rounded-full bg-leaf-800 text-white font-display font-bold text-sm hover:bg-leaf-600 active:scale-95 transition inline-flex items-center justify-center gap-1.5">
      Add <span className="text-lg leading-none -mt-0.5" aria-hidden="true">+</span>
    </button>
  );

const DishCard = memo(function DishCard({ dish, qty, add, index }) {
  const photo = useRef(null);
  const onAdd = () => {
    add(dish.id, 1);
    flyToCart(photo.current, thumb(dish.img));
  };
  return (
    <Reveal as="article" delay={(index % 4) * 80} className="h-full">
      <div {...tilt} className="tilt group relative h-full bg-card rounded-2xl sm:rounded-3xl border border-line overflow-hidden flex flex-col hover:shadow-2xl">
        <div ref={photo} data-scroll className="relative h-28 min-[400px]:h-32 sm:h-40 overflow-hidden bg-leaf-900">
          <img
            src={dish.img}
            alt={dish.name}
            width="720"
            height="720"
            loading="lazy"
            decoding="async"
            className="card-photo w-full h-full object-cover scale-[1.2] transition-transform duration-700 group-hover:scale-[1.32]"
          />
          <span className="absolute left-2 bottom-2 sm:left-3 sm:bottom-3 max-w-[calc(100%-1rem)] truncate bg-leaf-950/85 text-white text-[0.65rem] sm:text-xs font-semibold px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">{dish.tag}</span>
        </div>
        <div className="p-3 sm:p-4 flex flex-col grow">
          <h3 className="font-display font-bold text-base min-[400px]:text-lg sm:text-xl leading-tight">{dish.name}</h3>
          <p className="text-muted text-[0.8rem] sm:text-sm leading-snug mt-1 mb-3 grow line-clamp-3 sm:line-clamp-none">{dish.desc}</p>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-3 border-t border-dashed border-line">
            <p className="font-display font-extrabold text-xl sm:text-2xl leading-none tabular-nums">
              <span className="text-accent text-[0.7em] font-bold mr-0.5">₹</span>{dish.price}
            </p>
            <QtyControl qty={qty} name={dish.name} onAdd={onAdd} onRemove={() => add(dish.id, -1)} />
          </div>
        </div>
        <span className="glare" />
      </div>
    </Reveal>
  );
});

export default function Menu({ cart, add }) {
  const [cat, setCat] = useState("All");
  const items = useMemo(() => (cat === "All" ? MENU : MENU.filter((m) => m.cat === cat)), [cat]);

  return (
    <section id="menu" className="wrap py-16 sm:py-20">
      <Reveal>
        <p className="kicker">Today's menu</p>
        <ScrubWords className="h2" text="What will you have?" />
        <p className="text-muted text-base sm:text-lg mt-3 max-w-xl">
          Add what you like and send the order on WhatsApp. We'll keep your parcel ready.
        </p>
      </Reveal>

      <div className="no-bar flex gap-2 overflow-x-auto py-5 sm:py-6 -mx-5 px-5" role="tablist" aria-label="Menu categories">
        {CATS.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={cat === c}
            onClick={() => setCat(c)}
            className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-full font-display font-bold text-base sm:text-lg whitespace-nowrap border-2 transition-all active:scale-95 ${
              cat === c ? "bg-leaf-800 border-leaf-800 text-white scale-105" : "bg-card border-line hover:border-leaf-600"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* keyed by category so the cards animate in again when the filter changes */}
      <div key={cat} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
        {items.map((d, i) => (
          <DishCard key={d.id} dish={d} qty={cart[d.id] || 0} add={add} index={i} />
        ))}
      </div>
    </section>
  );
}
