import { prefersReducedMotion } from "./hooks";

const canHover = () => typeof matchMedia === "function" && matchMedia("(hover: hover)").matches;

/* Card leans toward the pointer; pair with the .tilt class */
export const tilt = {
  onPointerMove(e) {
    if (!canHover()) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${((x - 0.5) * 9).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${((0.5 - y) * 9).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
  },
  onPointerLeave(e) {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  },
};

/* A small round copy of the dish photo flies from the card into the cart bar */
export const flyToCart = (fromEl, src) => {
  if (!fromEl || prefersReducedMotion() || !fromEl.animate) return;
  const from = fromEl.getBoundingClientRect();
  const target = document.getElementById("cart-target")?.getBoundingClientRect();
  const tx = target ? target.left + 40 : innerWidth / 2;
  const ty = target ? target.top + target.height / 2 : innerHeight - 48;
  const size = 88;
  const img = Object.assign(new Image(size, size), { src, alt: "" });
  Object.assign(img.style, {
    position: "fixed", left: `${from.left + from.width / 2 - size / 2}px`, top: `${from.top + from.height / 2 - size / 2}px`,
    borderRadius: "50%", border: "3px solid #f4b41a", boxShadow: "0 10px 30px rgb(0 0 0 / .4)", zIndex: 60, pointerEvents: "none", objectFit: "cover",
  });
  document.body.append(img);
  const dx = tx - (from.left + from.width / 2);
  const dy = ty - (from.top + from.height / 2);
  img
    .animate(
      [
        { transform: "translate(0,0) scale(.4)", opacity: 0 },
        { transform: `translate(${dx * 0.25}px, ${Math.min(-60, dy * 0.1) - 40}px) scale(1.15)`, opacity: 1, offset: 0.3 },
        { transform: `translate(${dx}px, ${dy}px) scale(.25) rotate(200deg)`, opacity: 0.6 },
      ],
      { duration: 750, easing: "cubic-bezier(.4,0,.6,1)" }
    )
    .finished.finally(() => img.remove());
};

export const thumb = (img) => img.replace("/images/", "/images/thumbs/");
