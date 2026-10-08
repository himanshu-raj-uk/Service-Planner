import React, { memo, useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";


const BANNER_IMG =
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e";

const bannerSrc = (w) => `${BANNER_IMG}?auto=format&fit=crop&w=${w}&q=85`;

const BANNER_SRC = bannerSrc(1200);
const BANNER_SRCSET = [480, 800, 1200]
  .map((w) => `${bannerSrc(w)} ${w}w`)
  .join(", ");
const BANNER_SIZES = "(min-width: 540px) 484px, calc(100vw - 56px)";

const BENEFITS = ["Easy Planning", "Smart Organization", "Stress-Free Experience"];

const CTA_CLASS =
  "rounded-xl border border-[var(--border-color)] bg-[var(--app-surface)] px-7 py-3 text-sm font-semibold text-[var(--text-primary)] shadow-md transition-[translate,color,background-color,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-indigo-600 hover:bg-indigo-600 hover:text-white hover:shadow-xl hover:shadow-indigo-500/20 focus:border-indigo-600 focus:bg-indigo-600 focus:text-white focus:outline-none active:translate-y-0 active:border-indigo-700 active:bg-indigo-700 active:text-white dark:hover:border-indigo-500 dark:hover:bg-indigo-500 dark:focus:border-indigo-500 dark:focus:bg-indigo-500 dark:active:border-indigo-600 dark:active:bg-indigo-600";

const FLOAT_CARD_CLASS =
  "absolute rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-lg dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/30";

const Banner = () => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const imgRef = useRef(null);
  const navigate = useNavigate();

  // The image can finish loading (cache / fast network) before React attaches onLoad.
  useEffect(() => {
    if (imgRef.current?.complete) setImageLoaded(true);
  }, []);

  const handleLoaded = useCallback(() => setImageLoaded(true), []);

  const handleStartPlanning = useCallback(() => {
    const token = localStorage.getItem("userToken");

    if (token) {
      navigate("/tour");
    } else {
      navigate("/register");
    }
  }, [navigate]);

  return (
    <section className="relative w-full overflow-hidden bg-[#f4f6fa] text-slate-900 transition-colors duration-500 dark:bg-[#0f172a] dark:text-slate-100">
      {/* Background Grid Pattern */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center px-5 pb-0 pt-8 sm:px-8 sm:pb-0 sm:pt-10 lg:px-10 lg:pb-0 lg:pt-12">
        <div className="grid w-full items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-16">
          {/* Left Content */}
          <div className="relative z-10 text-center">
            <h1 className="mx-auto max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              Plan Your Perfect
              <span className="block bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400">
                Journey With Ease
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7 lg:text-lg dark:text-slate-300">
              Organize your tours, birthdays, events, and corporate plans in
              one simple place. Create memorable experiences without the
              planning stress.
            </p>

            {/* Benefits */}
            <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-3 text-sm font-medium text-slate-700 dark:text-slate-300">
              {BENEFITS.map((benefit) => (
                <span key={benefit} className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400">
                    ✓
                  </span>
                  {benefit}
                </span>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={handleStartPlanning}
                className={CTA_CLASS}
              >
                Start Planning
              </button>
            </div>
          </div>

          {/* Image */}
          <div className="relative flex min-h-[300px] items-center justify-center sm:min-h-[380px] lg:min-h-[450px]">
            <div className="relative z-10 w-full max-w-[500px] animate-[bannerFloat_3.5s_ease-in-out_infinite] will-change-transform">
              {/* Image Card */}
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white bg-white p-2 shadow-[0_18px_50px_rgba(15,23,42,0.14)] transition-transform duration-500 hover:scale-[1.015] dark:border-emerald-400/60 dark:bg-slate-900 dark:shadow-[0_18px_50px_rgba(0,0,0,0.35)]">
                {!imageLoaded && (
                  <div className="absolute inset-2 z-20 flex items-center justify-center rounded-[1.4rem] bg-slate-100 dark:bg-slate-800">
                    <div className="h-9 w-9 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600 dark:border-slate-700 dark:border-t-emerald-400" />
                  </div>
                )}

                <div className="relative overflow-hidden rounded-[1.4rem]">
                  {/* LCP image: eager + high priority, sized so layout never shifts */}
                  <img
                    ref={imgRef}
                    src={BANNER_SRC}
                    srcSet={BANNER_SRCSET}
                    sizes={BANNER_SIZES}
                    width={1200}
                    height={900}
                    alt="Beautiful tropical travel destination"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    onLoad={handleLoaded}
                    onError={handleLoaded}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/25 via-transparent to-transparent dark:from-slate-950/45" />
                </div>
              </div>

              {/* Floating Info */}
              <div className={`${FLOAT_CARD_CLASS} -bottom-4 -left-3 sm:-left-5`}>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Your next adventure
                </p>

                <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                  Starts here ✈️
                </p>
              </div>

              {/* Floating Discovery */}
              <div className={`${FLOAT_CARD_CLASS} -right-3 -top-4 sm:-right-5`}>
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-50 text-sm dark:bg-emerald-400/10">
                    📍
                  </span>

                  <div>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">
                      Discover
                    </p>

                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      New Places
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(Banner);