import { MENU } from "../data";

const coffee = MENU.find((m) => m.name === "Filter Coffee");
const tea = MENU.find((m) => m.name === "Tea");
const RING = `FILTER COFFEE · ₹${coffee.price} · `.repeat(3);

/* Pinned stage: the photo opens from a porthole on the pour while the copy arrives line by line.
   Everything is driven by --p from the scroll position (see .kaapi-* in index.css). */
export default function CoffeeBand({ cart, add }) {
  return (
    <section data-scroll="pin" style={{ "--len": "200vh" }} className="pin-track bg-leaf-950 text-white">
      <div className="pin-stage flex items-center">
        <div className="wrap grid md:grid-cols-2 gap-9 md:gap-14 items-center w-full">
          <div className="pin-media relative w-full mx-auto max-w-[min(520px,34svh)] md:max-w-[min(520px,68svh)]">
            <div className="kaapi-photo aspect-square rounded-[2rem] overflow-hidden">
              <img
                src="/images/coffee-large.jpg"
                alt="Filter coffee being poured from a steel tumbler into a brass tumbler set in a davara"
                width="1024"
                height="1024"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>

            <svg className="steam-real absolute left-[36%] top-[26%] w-[30%] h-[32%] pointer-events-none mix-blend-screen" viewBox="0 0 100 110" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" aria-hidden="true">
              <defs><filter id="steam-blur"><feGaussianBlur stdDeviation="4" /></filter></defs>
              <g filter="url(#steam-blur)" opacity=".55">
                <path d="M26 104c-16-22 16-34 0-62" />
                <path d="M52 108c-16-24 16-38 0-70" />
                <path d="M78 104c-16-22 16-34 0-62" />
              </g>
            </svg>

            <svg className="kaapi-ring absolute -inset-[11%] pointer-events-none" viewBox="0 0 200 200" aria-hidden="true">
              <defs><path id="ring-path" d="M100 100m-92 0a92 92 0 1 1 184 0a92 92 0 1 1-184 0" /></defs>
              <text className="font-display font-bold" fontSize="11.5" textLength="570" lengthAdjust="spacing" fill="#f4b41a">
                <textPath href="#ring-path">{RING}</textPath>
              </text>
            </svg>
          </div>

          <div>
            <p className="kaapi-line font-display font-semibold text-manjal text-lg" style={{ "--at": 0.1 }}>After the meal</p>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl lg:text-6xl leading-[1.02] mt-1">
              <span className="kaapi-line block" style={{ "--at": 0.18 }}>Finish with a</span>
              <span className="kaapi-line block text-manjal" style={{ "--at": 0.27 }}>filter coffee.</span>
            </h2>
            <p className="kaapi-line text-white/75 md:text-lg mt-3 md:mt-4 max-w-md" style={{ "--at": 0.38 }}>
              {coffee.desc} ₹{coffee.price} a cup. Or a {tea.desc.toLowerCase().replace(".", "")} for ₹{tea.price}.
            </p>
            <div className="kaapi-line flex flex-wrap gap-3 mt-5 md:mt-6" style={{ "--at": 0.48 }}>
              {[coffee, tea].map((d) => (
                <button key={d.id} onClick={() => add(d.id, 1)} className={d === coffee ? "btn-manjal" : "btn-ghost"}>
                  Add {d.name.toLowerCase()}
                  {cart[d.id] ? <b key={cart[d.id]} className="bump bg-leaf-950 text-white rounded-full min-w-7 h-7 px-2 grid place-items-center text-sm">{cart[d.id]}</b> : null}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
