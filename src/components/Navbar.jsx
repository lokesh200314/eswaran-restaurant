import { useState } from "react";
import { NAV, telLink } from "../data";
import { PhoneIcon, StatusPill, Wordmark } from "./ui";

export default function Navbar({ status }) {
  const [open, setOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-40 bg-paper/90 backdrop-blur border-b border-line">
      <div className="progress absolute inset-x-0 bottom-[-3px] h-[3px] bg-manjal" aria-hidden="true" />
      <div className="wrap h-[68px] flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3" aria-label="Eswaran Restaurant">
          <Wordmark />
        </a>

        <div className="hidden md:flex items-center gap-7 font-display font-semibold text-[17px]">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className="hover:text-accent transition-colors">{label}</a>
          ))}
          <a href={telLink} className="btn-leaf !py-2 !px-5"><PhoneIcon /> Call</a>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="md:hidden w-11 h-11 grid place-items-center rounded-full border border-line"
          aria-label="Menu"
          aria-expanded={open}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M4 4l12 12M16 4L4 16" /> : <path d="M3 5h14M3 10h14M3 15h14" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden wrap pb-5 flex flex-col gap-1 font-display font-semibold text-lg">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="py-2 border-b border-line">{label}</a>
          ))}
          <StatusPill status={status} className="bg-card border border-line self-start mt-3" />
          <a href={telLink} className="btn-leaf mt-3"><PhoneIcon /> Call us</a>
        </div>
      )}
    </nav>
  );
}
