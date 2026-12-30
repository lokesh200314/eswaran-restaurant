import { useInView } from "../hooks";

/* Text-only logo. Everything is sized in em, so `className="text-[2.5rem]"` scales the whole lockup. */
export const Wordmark = ({ light = false, className = "text-[1.6rem]" }) => (
  <span className={`wordmark inline-block leading-none ${className}`}>
    <b className={`block font-display font-black tracking-[-0.045em] ${light ? "text-white" : "text-leaf-800 dark:text-leaf-100"}`}>
      ESWARAN<i className="wordmark-dot" aria-hidden="true" />
    </b>
    <small className={`block font-display font-semibold text-[0.47em] tracking-[0.04em] mt-[0.22em] ${light ? "text-white/70" : "text-muted"}`} lang="ta">
      ஈஸ்வரன் உணவகம்
    </small>
  </span>
);

/* Fades and slides up when scrolled into view */
export const Reveal = ({ as: Tag = "div", delay = 0, className = "", children, ...rest }) => {
  const [ref, inView] = useInView();
  return (
    <Tag ref={ref} style={{ "--d": `${delay}ms` }} className={`rv ${inView ? "in" : ""} ${className}`} {...rest}>
      {children}
    </Tag>
  );
};

export const StatusPill = ({ status, className = "" }) => (
  <span className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold ${className}`}>
    <span className={`w-2.5 h-2.5 rounded-full ${status.open ? "bg-leaf-400 live-dot" : "bg-manjal"}`} />
    {status.text}
  </span>
);

const Svg = ({ children, size = 18, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
    {children}
  </svg>
);

export const PhoneIcon = (p) => (
  <Svg {...p}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </Svg>
);
export const ChatIcon = (p) => (
  <Svg {...p}>
    <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-5A8.5 8.5 0 1 1 21 11.5Z" />
  </Svg>
);
export const PinIcon = (p) => (
  <Svg {...p}>
    <path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </Svg>
);
export const ArrowIcon = (p) => (
  <Svg {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Svg>
);

/* Filter coffee in a davara-tumbler, with rising steam */
export const Tumbler = ({ className = "" }) => (
  <svg viewBox="0 0 100 110" className={className} aria-hidden="true">
    <g className="aavi" fill="none" stroke="#f4b41a" strokeWidth="3" strokeLinecap="round">
      <path d="M40 34c-5-6 5-10 0-18" />
      <path d="M50 30c-5-7 5-11 0-20" />
      <path d="M60 34c-5-6 5-10 0-18" />
    </g>
    <path d="M18 78h64l-7 24a4 4 0 0 1-4 3H29a4 4 0 0 1-4-3Z" fill="#b9c2c8" />
    <ellipse cx="50" cy="78" rx="34" ry="6" fill="#e4e9ec" />
    <path d="M33 44h34l-4 38H37Z" fill="#d3dade" />
    <path d="M33 44h9l2 38h-7Z" fill="#fff" opacity=".45" />
    <ellipse cx="50" cy="44" rx="17" ry="4.5" fill="#eef2f4" />
    <ellipse cx="50" cy="44.5" rx="14" ry="3.2" fill="#6b3b1a" />
    <ellipse cx="47" cy="44" rx="6" ry="1.4" fill="#c89a6a" />
  </svg>
);

/* Heading whose words light up one by one as it rises through the screen. "\n" in text is a line break. */
export const ScrubWords = ({ as: Tag = "h2", text, className = "", from = 0.14, gap = 0.035 }) => {
  let i = 0;
  return (
    <Tag data-scroll className={`scrub-words ${className}`} aria-label={text.replace("\n", " ")}>
      {text.split("\n").map((line, l) => (
        <span key={line} aria-hidden="true" className="!opacity-100">
          {l > 0 && <br />}
          {line.split(" ").map((word) => (
            <span key={word + i} className="scrub-word" style={{ "--at": (from + i++ * gap).toFixed(3) }}>{word} </span>
          ))}
        </span>
      ))}
    </Tag>
  );
};
