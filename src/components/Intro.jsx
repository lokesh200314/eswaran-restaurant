import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../hooks";
import { Wordmark } from "./ui";

const KEY = "eswaran-intro";

export const shouldPlayIntro = () => {
  try {
    return !prefersReducedMotion() && !sessionStorage.getItem(KEY);
  } catch {
    return false;
  }
};

/* Once per visit: two banana-leaf halves part like a curtain, then the page comes in. */
export default function Intro({ onOpen }) {
  const [phase, setPhase] = useState("closed");

  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
    }
    const open = setTimeout(() => {
      setPhase("open");
      onOpen();
    }, 900);
    const done = setTimeout(() => setPhase("done"), 1900);
    return () => {
      clearTimeout(open);
      clearTimeout(done);
    };
  }, [onOpen]);

  if (phase === "done") return null;

  return (
    <div className={`intro fixed inset-0 z-[100] pointer-events-none ${phase === "open" ? "intro-open" : ""}`} aria-hidden="true">
      <div className="intro-half intro-top ilai-bg absolute inset-x-0 top-0 h-1/2 border-b-2 border-manjal" />
      <div className="intro-half intro-bottom ilai-bg absolute inset-x-0 bottom-0 h-1/2 border-t-2 border-manjal" />
      <div className="absolute inset-0 grid place-items-center">
        <div className="intro-logo text-center">
          <Wordmark light className="text-[3.2rem] sm:text-[4.5rem]" />
        </div>
      </div>
    </div>
  );
}
