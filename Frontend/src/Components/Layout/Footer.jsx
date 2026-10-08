import { memo, useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import { Link } from "react-router-dom";

/* ---------------------------------------------------------
   Static data (module level: created once, not on every render)
--------------------------------------------------------- */

const PLANNER_SERVICES = [
  { label: "Travel Plan", path: "/tour" },
  { label: "Birthday Plan", path: "/birthday" },
  { label: "Event Plan", path: "/event" },
  { label: "Corporate Party", path: "/corporate" },
];

const COMPANY_LINKS = [
  { label: "About Us", path: "/about" },
  { label: "Privacy Policy", path: "/privacy-policy" },
  { label: "Terms & Conditions", path: "/terms" },
];

const THOUGHTS = [
  "Plan today, create memories that last forever.",
  "Every great journey begins with a thoughtful plan.",
  "Your perfect experience starts with one simple idea.",
  "Turn your plans into moments worth remembering.",
  "Good planning makes every experience more meaningful.",
  "Dream it, plan it, experience it.",
  "Make every destination part of your story.",
  "The best memories are the ones you plan with heart.",
  "Small plans can create unforgettable moments.",
  "Your next beautiful memory may be one plan away.",
  "Plan with purpose and enjoy every moment.",
  "Great experiences begin with great preparation.",
  "Make your special moments truly special.",
  "Where plans become experiences and experiences become memories.",
  "Travel more, celebrate more, remember more.",
  "Every celebration deserves a thoughtful beginning.",
  "Create moments today that you will smile about tomorrow.",
  "A little planning can make every experience extraordinary.",
  "Your journey deserves a plan as unique as you are.",
  "Plan something beautiful. Make it unforgettable.",
  "Explore new places, celebrate meaningful moments.",
  "Better planning brings better experiences.",
  "Make time for moments that matter.",
  "Your next adventure is waiting to be planned.",
];

const DOT_INDEXES = [0, 1, 2, 3, 4];

const SOCIAL_BASE =
  "flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 bg-white/70 text-slate-500 transition-[translate,color,background-color,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:text-white dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-400 dark:hover:text-white";

const SOCIALS = [
  {
    label: "Facebook",
    Icon: FaFacebookF,
    hover:
      "hover:border-[#1877F2] hover:bg-[#1877F2] hover:shadow-[0_8px_22px_rgba(24,119,242,0.28)] dark:hover:border-[#1877F2] dark:hover:bg-[#1877F2] dark:hover:shadow-[0_8px_22px_rgba(24,119,242,0.32)]",
  },
  {
    label: "Instagram",
    Icon: FaInstagram,
    hover:
      "hover:border-[#E4405F] hover:bg-[#E4405F] hover:shadow-[0_8px_22px_rgba(228,64,95,0.28)] dark:hover:border-[#E4405F] dark:hover:bg-[#E4405F] dark:hover:shadow-[0_8px_22px_rgba(228,64,95,0.32)]",
  },
  {
    label: "Twitter",
    Icon: FaTwitter,
    hover:
      "hover:border-[#1DA1F2] hover:bg-[#1DA1F2] hover:shadow-[0_8px_22px_rgba(29,161,242,0.28)] dark:hover:border-[#1DA1F2] dark:hover:bg-[#1DA1F2] dark:hover:shadow-[0_8px_22px_rgba(29,161,242,0.32)]",
  },
  {
    label: "LinkedIn",
    Icon: FaLinkedinIn,
    hover:
      "hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:shadow-[0_8px_22px_rgba(10,102,194,0.28)] dark:hover:border-[#0A66C2] dark:hover:bg-[#0A66C2] dark:hover:shadow-[0_8px_22px_rgba(10,102,194,0.32)]",
  },
];

const FOOTER_LINK_CLASS =
  "group inline-flex items-center gap-1 text-sm text-slate-500 transition-[translate,color] duration-300 hover:translate-x-1 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300";

const FOOTER_ARROW_CLASS =
  "opacity-0 transition-[translate,opacity] duration-300 group-hover:translate-x-0.5 group-hover:opacity-100";

const COLUMN_TITLE_CLASS =
  "mb-2 text-sm font-medium text-slate-800 transition-colors duration-500 dark:text-slate-100 sm:text-base";

const CURRENT_YEAR = new Date().getFullYear();

/* ---------------------------------------------------------
   Rotating thought.
   Isolated so the 2.5s tick re-renders ONLY this tiny
   component instead of the whole footer. The ticker also
   pauses while the footer is off screen or the tab is hidden,
   and its timeout is now actually cleaned up.
--------------------------------------------------------- */

const ThoughtTicker = memo(function ThoughtTicker() {
  const [currentThought, setCurrentThought] = useState(0);
  const [thoughtVisible, setThoughtVisible] = useState(true);

  const rootRef = useRef(null);
  const inViewRef = useRef(true);

  useEffect(() => {
    const el = rootRef.current;

    if (!el || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      inViewRef.current = entry.isIntersecting;
    });

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let timeout = 0;

    const interval = window.setInterval(() => {
      if (!inViewRef.current || document.hidden) return;

      setThoughtVisible(false);

      window.clearTimeout(timeout);

      timeout = window.setTimeout(() => {
        setCurrentThought((prev) => (prev + 1) % THOUGHTS.length);
        setThoughtVisible(true);
      }, 250);
    }, 2500);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <div ref={rootRef} className="flex flex-col items-center text-center">
      <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-300 sm:text-xs">
        A Thought for Your Journey
      </p>

      <div className="mt-1 flex min-h-[30px] w-full max-w-3xl items-center justify-center px-2 sm:min-h-[34px]">
        <p
          aria-live="polite"
          className={`text-sm font-medium leading-5 text-slate-600 transition-[translate,opacity] duration-300 dark:text-slate-300 sm:text-[15px] sm:leading-6 ${thoughtVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-1 opacity-0"
            }`}
        >
          {THOUGHTS[currentThought]}
        </p>
      </div>

      <div className="mt-1 flex items-center gap-1.5">
        {DOT_INDEXES.map((index) => (
          <span
            key={index}
            className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${currentThought % 5 === index
                ? "w-5 bg-indigo-500 dark:bg-indigo-400"
                : "w-1.5 bg-slate-300 dark:bg-slate-700"
              }`}
          />
        ))}
      </div>
    </div>
  );
});

/* ---------------------------------------------------------
   Footer
--------------------------------------------------------- */

const LinkColumn = memo(function LinkColumn({ title, links }) {
  return (
    <div className="lg:col-span-3">
      <h3 className={COLUMN_TITLE_CLASS}>{title}</h3>

      <ul className="space-y-1.5">
        {links.map((item) => (
          <li key={item.label}>
            <Link to={item.path} className={FOOTER_LINK_CLASS}>
              {item.label}

              <ArrowUpRight size={13} className={FOOTER_ARROW_CLASS} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
});

function Footer() {
  return (
    <footer className="cv-auto relative w-full overflow-hidden border-t border-slate-200/80 bg-[#f4f6fa] text-slate-900 transition-colors duration-500 dark:border-slate-800 dark:bg-[#0f172a] dark:text-slate-100">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-100" />

      <div className="pointer-events-none absolute -left-32 -top-28 h-64 w-64 rounded-full bg-indigo-300/8 blur-3xl will-change-transform dark:bg-indigo-500/8" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-64 w-64 rounded-full bg-blue-300/8 blur-3xl will-change-transform dark:bg-blue-500/8" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-6">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-5 lg:grid-cols-12 lg:gap-7">
          <div className="sm:col-span-2 lg:col-span-6">
            <Link
              to="/"
              className="group flex min-w-0 items-center"
              aria-label="Service Planner Home"
            >
              <div className="flex h-[44px] w-auto min-w-0 max-w-[185px] min-[360px]:h-[47px] min-[360px]:max-w-[200px] sm:h-[50px] sm:max-w-[220px] md:h-[53px] md:max-w-[235px] lg:h-[56px] lg:max-w-[250px]">
                {/* Footer is below the fold: lazy, not high priority */}
                <img
                  src="/Service-Planner/Service_Planner_Logo.png"
                  alt="Service Planner"
                  className="block h-full w-auto max-w-full object-contain object-left transition-transform duration-200 group-hover:scale-[1.01]"
                  draggable="false"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </Link>

            <p className="mt-2 max-w-xl text-sm leading-5 text-slate-500 transition-colors duration-500 dark:text-slate-400 sm:mt-2.5 sm:text-[15px] sm:leading-6">
              Service Planner is your all-in-one platform to plan travel,
              birthdays, weddings, corporate events, parties and memorable
              experiences with experience agents and members.
            </p>

            <div className="mt-2.5 flex flex-wrap gap-2 sm:mt-3">
              {SOCIALS.map(({ label, Icon, hover }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className={`${SOCIAL_BASE} ${hover}`}
                >
                  <Icon size={13} />
                </a>
              ))}
            </div>
          </div>

          <LinkColumn title="Planner Services" links={PLANNER_SERVICES} />
          <LinkColumn title="Company" links={COMPANY_LINKS} />
        </div>

        <div className="mt-4 border-t border-slate-200/80 pt-3 transition-colors duration-500 dark:border-slate-700/60 sm:mt-5 sm:pt-4">
          <ThoughtTicker />
        </div>

        <div className="mt-3 border-t border-slate-200/80 pt-2.5 transition-colors duration-500 dark:border-slate-700/60 sm:mt-4 sm:pt-3">
          <div className="flex items-center justify-center text-center">
            <p className="text-xs leading-5 text-slate-400 transition-colors duration-500 dark:text-slate-500 sm:text-sm">
              © {CURRENT_YEAR} Service Planner. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default memo(Footer);