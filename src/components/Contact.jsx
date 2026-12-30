import { ADDRESS, HOURS, MAP_URL, NAV, PHONE_DISPLAY, fmtTime, telLink, waLink } from "../data";
import { ArrowIcon, ChatIcon, PhoneIcon, PinIcon, Reveal, StatusPill, Wordmark } from "./ui";

const MAP_EMBED = `${MAP_URL.replace("maps.google.com/?", "www.google.com/maps?")}&z=16&output=embed`;

/* Edge-to-edge live map. Behind it sits a pin on leaf green, shown until the map loads or if it can't. */
const MapBackdrop = () => (
  <div data-scroll className="relative h-[300px] sm:h-[380px] lg:absolute lg:inset-0 lg:h-auto overflow-hidden ilai-bg">
    <div className="absolute inset-0 grid place-items-center">
      <span className="relative grid place-items-center">
        <span className="map-ripple absolute w-12 h-12 rounded-full border-2 border-manjal" />
        <span className="map-ripple absolute w-12 h-12 rounded-full border-2 border-manjal" />
        <span className="map-pin text-manjal"><PinIcon size={44} /></span>
      </span>
    </div>
    <div className="map-zoom absolute inset-0">
      <iframe
        src={MAP_EMBED}
        title="Map of GH Road, Nagapattinam"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="map-frame w-full h-full border-0"
      />
    </div>
    {/* soft fade so the card reads clearly against the map */}
    <div className="hidden lg:block absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-paper/70 to-transparent pointer-events-none" />
  </div>
);

const InfoCard = ({ status }) => (
  <Reveal className="from-left relative bg-card text-ink rounded-[2rem] shadow-[0_40px_80px_-30px_rgb(11_38_22/0.55)] ring-1 ring-line p-5 sm:p-7 w-full sm:max-w-md sm:mx-auto lg:mx-0 lg:max-w-[380px]">
    <p className="kicker flex items-center gap-2">
      <span className="pin-drop inline-block"><PinIcon size={20} /></span> Find us
    </p>
    <h2 className="font-display font-extrabold text-2xl sm:text-3xl leading-[1.08] mt-1">
      On GH Road, next to the petrol bunk.
    </h2>
    <address className="not-italic text-muted mt-2">{ADDRESS.join(" ")}</address>

    <div className="mt-4 pt-4 border-t border-line">
      <StatusPill status={status} className="bg-leaf-100 dark:bg-leaf-900 text-leaf-900 dark:text-leaf-100 !px-3" />
      <ul className="mt-3">
        {HOURS.map((s) => {
          const live = status.open && status.session === s.name;
          return (
            <li key={s.name} className={`flex items-center justify-between gap-3 py-1.5 ${live ? "text-accent" : ""}`}>
              <span className="font-display font-bold">{s.name}</span>
              <span className="grow border-b border-dotted border-line translate-y-1" />
              <span className="font-semibold text-sm sm:text-base tabular-nums whitespace-nowrap">{fmtTime(s.open)} – {fmtTime(s.close)}</span>
            </li>
          );
        })}
      </ul>
      <p className="text-sm text-muted mt-1">Open all 7 days.</p>
    </div>

    <div className="mt-4 pt-4 border-t border-line">
      <a href={telLink} className="group inline-flex items-center gap-3">
        <span className="relative w-10 h-10 rounded-full bg-leaf-800 text-white grid place-items-center">
          <span className="map-ripple absolute inset-0 rounded-full border-2 border-leaf-600" />
          <span className="ring-ring"><PhoneIcon size={18} /></span>
        </span>
        <span className="font-display font-extrabold text-[1.35rem] sm:text-2xl whitespace-nowrap group-hover:text-accent transition-colors">{PHONE_DISPLAY}</span>
      </a>

      <div className="grid grid-cols-2 gap-2.5 mt-4">
        <a href={telLink} className="btn-leaf !px-3 !py-2.5"><PhoneIcon /> Call</a>
        <a href={waLink("Hi Eswaran Restaurant, I would like to place an order.")} target="_blank" rel="noreferrer" className="btn border-2 border-leaf-800 dark:border-leaf-400 text-leaf-800 dark:text-leaf-400 hover:bg-leaf-800 hover:text-white !px-3 !py-2">
          <ChatIcon /> WhatsApp
        </a>
        <a href={MAP_URL} target="_blank" rel="noreferrer" className="btn-manjal col-span-2 !py-2.5">
          Get directions <ArrowIcon />
        </a>
      </div>
      <p className="text-sm text-muted mt-3">We also take parcel, catering and party orders.</p>
    </div>
  </Reveal>
);

export default function Contact({ status }) {
  return (
    <>
      <section id="contact" className="relative overflow-hidden border-t border-line">
        <MapBackdrop />
        <div className="wrap relative pointer-events-none -mt-20 lg:mt-0 pb-12 lg:py-14">
          <div className="pointer-events-auto lg:w-fit">
            <InfoCard status={status} />
          </div>
        </div>
      </section>

      <footer className="site-footer bg-leaf-950 text-white">
        <div className="wrap pt-10 sm:pt-12 pb-5">
          <div className="grid grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr_1.2fr] gap-x-6 gap-y-8">
            <div className="col-span-2 lg:col-span-1">
              <a href="#top" className="inline-block" aria-label="Eswaran Restaurant, back to top">
                <Wordmark light />
              </a>
              <p className="mt-4 text-sm text-white/65 max-w-[30ch]">
                Banana-leaf meals, biryani, parotta and filter coffee on GH Road, Nagapattinam.
              </p>
            </div>

            <nav aria-label="Footer">
              <h3 className="foot-h">Explore</h3>
              <ul className="space-y-2 text-sm">
                {NAV.map(([label, href]) => (
                  <li key={href}><a href={href} className="foot-link">{label}</a></li>
                ))}
              </ul>
            </nav>

            <div>
              <h3 className="foot-h">Hours</h3>
              <ul className="space-y-2 text-sm text-white/75">
                {HOURS.map((s) => (
                  <li key={s.name}>
                    <span className="block text-white/50 text-xs">{s.name}</span>
                    <span className="whitespace-nowrap">{fmtTime(s.open)} – {fmtTime(s.close)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 lg:col-span-1">
              <h3 className="foot-h">Visit / order</h3>
              <address className="not-italic text-sm text-white/75 leading-relaxed">
                {ADDRESS.map((l) => <span key={l} className="block">{l}</span>)}
              </address>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                <li><a href={telLink} className="foot-link inline-flex items-center gap-2"><PhoneIcon className="w-4 h-4" />{PHONE_DISPLAY}</a></li>
                <li><a href={waLink("Hi Eswaran Restaurant")} target="_blank" rel="noreferrer" className="foot-link inline-flex items-center gap-2"><ChatIcon className="w-4 h-4" />WhatsApp</a></li>
                <li><a href={MAP_URL} target="_blank" rel="noreferrer" className="foot-link inline-flex items-center gap-2"><PinIcon className="w-4 h-4" />Directions</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/50">
            <p>© {new Date().getFullYear()} Eswaran Restaurant, Nagapattinam.</p>
            <a href="#top" className="foot-link">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
