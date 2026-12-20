import { useEffect, useState } from "react";
import { Sparkles, Sun } from "lucide-react";

const THEME_KEY = "theme";

const getInitialTheme = () => {
  if (typeof window === "undefined") {
    return "dark";
  }

  const savedTheme = localStorage.getItem(THEME_KEY);

  if (savedTheme === "dark" || savedTheme === "light") {
    return savedTheme;
  }

  return "dark";
};

const applyTheme = (theme) => {
  const root = document.documentElement;

  root.classList.toggle("dark", theme === "dark");
  root.setAttribute("data-theme", theme);
};

const ThemeToggle = () => {
  const [theme, setTheme] = useState(getInitialTheme);

  const isDark = theme === "dark";

  useEffect(() => {
    applyTheme(theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`
        fixed
        left-3
        bottom-3
        z-[200]

        flex
        items-center
        justify-center
        gap-2

        rounded-lg
        border

        px-3.5

        text-[11px]
        font-semibold
        tracking-wide

        transition-[width,height,background-color,border-color,color,box-shadow,transform]
        duration-500
        ease-[cubic-bezier(0.34,1.56,0.64,1)]

        active:scale-[0.97]

        sm:left-[18px]
        sm:bottom-[18px]

        ${
          isDark
            ? `
              h-11
              w-[112px]

              border-slate-700/90
              bg-slate-900
              text-indigo-300

              shadow-md
              shadow-black/25

              hover:border-indigo-500
              hover:bg-indigo-600
              hover:text-white
              hover:shadow-lg
              hover:shadow-indigo-500/25
            `
            : `
              h-9
              w-[88px]

              border-gray-200
              bg-white
              text-amber-500

              shadow-md
              shadow-gray-900/10

              hover:border-amber-400
              hover:bg-amber-500
              hover:text-white
              hover:shadow-lg
              hover:shadow-amber-500/25
            `
        }
      `}
    >
      <span
        className={`
          flex
          h-6
          w-6
          shrink-0
          items-center
          justify-center

          transition-all
          duration-300
          ease-out

          ${isDark ? "rotate-0 scale-100" : "rotate-[90deg] scale-100"}
        `}
      >
        {isDark ? (
          <Sparkles
            size={18}
            strokeWidth={2.3}
            className="transition-all duration-300"
          />
        ) : (
          <Sun
            size={18}
            strokeWidth={2.3}
            className="transition-all duration-300"
          />
        )}
      </span>

      <span
        className="
          leading-none
          whitespace-nowrap
        "
      >
        {isDark ? "ON" : "OFF"}
      </span>
    </button>
  );
};

export default ThemeToggle;
