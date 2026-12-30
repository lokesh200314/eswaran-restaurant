import { useMemo } from "react";
import { MENU, waLink } from "../data";
import { ArrowIcon } from "./ui";

export default function CartBar({ cart, clear }) {
  const { count, total, href } = useMemo(() => {
    const lines = MENU.filter((m) => cart[m.id]);
    const total = lines.reduce((s, m) => s + m.price * cart[m.id], 0);
    const text = [
      "Hi Eswaran Restaurant, I would like to order:",
      ...lines.map((m) => `${m.name} x ${cart[m.id]} = ₹${m.price * cart[m.id]}`),
      `Total: ₹${total}`,
    ].join("\n");
    return { count: lines.reduce((s, m) => s + cart[m.id], 0), total, href: waLink(text) };
  }, [cart]);

  if (!count) return null;

  return (
    <div className="slide-up fixed inset-x-0 z-50 px-3" style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 12px)" }}>
      <div id="cart-target" className="max-w-xl mx-auto bg-leaf-950 text-white rounded-full shadow-2xl pl-5 sm:pl-6 pr-2 py-2 flex items-center justify-between gap-3 border-2 border-manjal">
        <div className="leading-tight" aria-live="polite">
          <b key={count} className="bump inline-block font-display text-lg sm:text-xl whitespace-nowrap">{count} {count === 1 ? "item" : "items"} · ₹{total}</b>
          <button onClick={clear} className="block text-xs underline text-white/70 hover:text-white">Clear</button>
        </div>
        <a href={href} target="_blank" rel="noreferrer" className="btn-manjal !px-4 sm:!px-5 text-sm sm:text-base whitespace-nowrap">
          Order on WhatsApp <ArrowIcon />
        </a>
      </div>
    </div>
  );
}
