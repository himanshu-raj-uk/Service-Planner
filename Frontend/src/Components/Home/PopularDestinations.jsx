import React, { memo, useRef, useState } from "react";
import { MapPin, Plus, Minus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { destinations } from "../../Data/DestinationData";

const MAX_DOTS = 5;

const destinationImages = {
  Agra: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6hQO8Z6lq_WNaQbf_CSDfgvTcCD_VWPvbQVT58uy7Jw&s=10",
  Nainital:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-OvIKhWEchNM1-WrNELtg8bPaUG64zE5MDAlUI2_OVg&s=10",
  Varanasi:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXymK3-94pau9nk-6IuCUQ2kpQfWAYfAGffxvFDCh6kA&s=10",
  Amritsar:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSROLloL2LvnXgvdH_gRPuGLBE-AdIwYJ62MpFUz5dA1Q&s=10",
  Jaipur:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTzzGDNSDZvyCe826XUt6mtZQTZ0wP9IKQeIP9WhGE9g&s=10",
  Coorg:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwS_SpPbXUCNHUTJKoT19XEnCAJSk-HG30F9j2YMF_yQ&s=10",
  Udaipur:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-TYMQJ60XZALVCglQNwJYlQHcNn6C3FqWpb6TOD47nw&s=10",
  Goa: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxzJV38P9v2OPltkpB0nP97EAzrAUSNdJ7bJqpbp8UHw&s=10",
  Manali:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5kRXqUiuoiMPyTNrjGpiw5CNBDO18UhO941Kd_8iuTA&s=10", // last value wins over the first Manali URL given
  Rishikesh:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFYHgdB49NUslKqc3px6fp9qqJzIuxUqvLxmgASYU6MA&s=10",
  Mussoorie:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6w5i51W9UFNo9tU9tVFxHy39PDeRDHzUFBpG4o9lbcQ&s=10",
  Darjeeling:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs_2rJxb6Rx5w7pxvlYzgi3y7jYN6dsNW9AwidzmhU3Q&s=10",
  Munnar:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCS3y5YipXUhzebrCJhepaBw_XksAQWtmC3mfws6lIfQ&s=10",
  Ooty: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_RYTYbw4W-k7dggHo7EuDQOWHWnCES2noYlcf_Ev1QA&s=10",
  Srinagar:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQESNfj5xpsJKVsRlbE_0eeSIZjvDvvIGllbI4ic2eRWQ&s=10",
  Leh: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdZHuoo3hVQ126AmMoD6jPfBjK9tD14u2lG4rl-w2ZCw&s=10",
  Andaman:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpuh0hh3dgsYWThp8YLFiLowkLnD-9tDcl5eugJUxRuQ&s=10",
  Lakshadweep:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1oD5QOI6mOoABEXe-PwyZdngKPO4qCu9KsTL6g3_FHQ&s=10",
  "Mount Abu":
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfxQMVMDXNRWWWfnRhmu1L5K2PLSv1Ticd6hoCwaYPXA&s=10",
  Shimla:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTv6c1p6yAei0qZh4vjhb4ZvwGJGRo6G3Avm4sxdyDbFQ&s=10",
};

const CARD_CLASS =
  "group relative block h-[210px] w-[145px] cursor-pointer overflow-hidden rounded-2xl border border-white/80 bg-slate-900 text-left outline-none transition-all duration-300 ease-out hover:border-blue-500 hover:ring-2 hover:ring-blue-500/35 focus-visible:ring-2 focus-visible:ring-indigo-500 sm:h-[265px] sm:w-[190px] sm:rounded-3xl dark:border-blue-400/40 dark:bg-slate-900 dark:hover:border-blue-400 dark:hover:ring-blue-400/35 lg:h-[330px] lg:w-[240px] 2xl:h-[355px] 2xl:w-[260px]";

const DestinationCard = memo(function DestinationCard({
  place,
  image,
  onSelect,
}) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(place)}
      aria-label={`Plan a trip to ${place.name}`}
      className={CARD_CLASS}
    >
      {!failed && image ? (
        <img
          src={image}
          alt={place.name}
          decoding="async"
          draggable="false"
          onError={() => setFailed(true)}
        
          className="absolute inset-0 z-[2] h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 z-[2] flex items-center justify-center bg-slate-900">
          <MapPin className="h-8 w-8 text-slate-500" />
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 z-[3] bg-black/15 shadow-[inset_0_0_38px_10px_rgba(0,0,0,0.55)]" />

      <div className="pointer-events-none absolute inset-0 z-[4] bg-gradient-to-t from-black/90 via-black/30 via-40% to-transparent" />

      <div className="absolute inset-x-0 bottom-0 z-[5] p-3 text-left sm:p-5">
        <div className="mb-0.5 flex items-center gap-1 text-[10px] font-medium text-white/90 sm:mb-1 sm:gap-1.5 sm:text-xs">
          <MapPin className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
          <span>India</span>
        </div>

        <h3 className="truncate text-[13px] font-bold tracking-tight text-white sm:text-lg lg:text-xl">
          {place.name}
        </h3>
      </div>
    </button>
  );
});

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";

const PopularDestinations = () => {
  const navigate = useNavigate();
  const swiperRef = useRef(null);

  const [activeDot, setActiveDot] = useState(0);

  const total = destinations.length;
  const dotCount = Math.max(1, Math.min(total, MAX_DOTS));

  const getDotIndex = (slideIndex) => {
    if (total <= 1) return 0;
    return ((slideIndex % dotCount) + dotCount) % dotCount;
  };

  const handleDestinationClick = (destination) => {
    navigate("/tour", {
      state: { destination: destination.name },
    });
  };

  const handleSlideChange = (swiper) => {
    setActiveDot(getDotIndex(swiper.realIndex));
  };

  const handleDotClick = (dotIndex) => {
    if (!swiperRef.current || total === 0) return;

    const currentReal = swiperRef.current.realIndex ?? 0;
    const currentDot = getDotIndex(currentReal);
    const forwardSteps =
      (dotIndex - currentDot + dotCount) % dotCount || dotCount;
    const targetIndex = (currentReal + forwardSteps) % total;

    if (total > 2) {
      swiperRef.current.slideToLoop(targetIndex, 850);
    } else {
      swiperRef.current.slideTo(targetIndex, 850);
    }
  };

  const handleNextSlide = () => {
    if (!swiperRef.current || total <= 1) return;
    swiperRef.current.slideNext(850);
  };

  const handlePreviousSlide = () => {
    if (!swiperRef.current || total <= 1) return;
    swiperRef.current.slidePrev(850);
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#f4f6fa] pb-4 text-slate-900 transition-colors duration-500 sm:pb-6 lg:pb-8 dark:bg-[#0f172a] dark:text-slate-100">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0" />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#f4f6fa]/70 via-transparent to-[#f4f6fa]/70 dark:from-[#0f172a]/70 dark:to-[#0f172a]/70" />

      <div className="relative z-10 w-full">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600 backdrop-blur-md dark:border-blue-400/30 dark:bg-slate-900/60 dark:text-blue-200">
              <MapPin className="h-3.5 w-3.5" />
              Explore India
            </span>

            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
              Popular Destinations
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base dark:text-slate-300">
              Discover India's most loved destinations and find the perfect
              place for your next journey.
            </p>
          </div>
        </div>

        <div className="mt-5 w-full overflow-hidden sm:mt-8">
          <Swiper
            modules={[Autoplay, EffectCoverflow, A11y]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              setActiveDot(getDotIndex(swiper.realIndex));
            }}
            onSlideChange={handleSlideChange}
            effect="coverflow"
            centeredSlides={true}
            slidesPerView="auto"
            loop={total > 2}
            loopAdditionalSlides={Math.min(total, 6)}
            grabCursor={true}
            watchSlidesProgress={true}
            speed={850}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: false,
              waitForTransition: true,
            }}
            coverflowEffect={{
              rotate: 18,
              stretch: -18,
              depth: 120,
              modifier: 1,
              scale: 0.88,
              slideShadows: false,
            }}
            breakpoints={{
              0: {
                spaceBetween: 8,
                coverflowEffect: {
                  rotate: 12,
                  stretch: -12,
                  depth: 70,
                  modifier: 1,
                  scale: 0.86,
                  slideShadows: false,
                },
              },
              640: {
                spaceBetween: 16,
                coverflowEffect: {
                  rotate: 16,
                  stretch: -16,
                  depth: 100,
                  modifier: 1,
                  scale: 0.88,
                  slideShadows: false,
                },
              },
              1024: {
                spaceBetween: 24,
                coverflowEffect: {
                  rotate: 18,
                  stretch: -18,
                  depth: 120,
                  modifier: 1,
                  scale: 0.88,
                  slideShadows: false,
                },
              },
            }}
            className="popular-destinations-swiper !overflow-visible"
          >
            {destinations.map((place, index) => (
              <SwiperSlide
                key={`${place.name}-${index}`}
                className="!flex !h-auto !w-auto items-center justify-center"
              >
                <DestinationCard
                  place={place}
                  image={destinationImages[place.name]}
                  onSelect={handleDestinationClick}
                />
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="mt-8 flex items-center justify-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={handlePreviousSlide}
              disabled={total <= 1}
              aria-label="Previous destination slide"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-blue-400/60 text-blue-500 transition-all duration-300 hover:border-blue-500 hover:bg-blue-500 hover:text-white active:scale-90 disabled:cursor-not-allowed disabled:opacity-40 sm:h-6 sm:w-6 dark:text-blue-400"
            >
              <Minus className="h-4 w-4" />
            </button>

            {Array.from({ length: dotCount }, (_, dot) => dot).map((dot) => (
              <button
                key={dot}
                type="button"
                onClick={() => handleDotClick(dot)}
                aria-label={`Go to destination slide ${dot + 1}`}
                aria-current={activeDot === dot ? "true" : undefined}
                className={`cursor-pointer rounded-full transition-all duration-300 ease-out ${
                  activeDot === dot
                    ? "h-2.5 w-5 bg-blue-500"
                    : "h-2.5 w-2.5 bg-slate-400 hover:bg-blue-500 dark:bg-slate-600 dark:hover:bg-blue-400"
                }`}
              />
            ))}

            <button
              type="button"
              onClick={handleNextSlide}
              disabled={total <= 1}
              aria-label="Next destination slide"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-blue-400/60 text-blue-500 transition-all duration-300 hover:border-blue-500 hover:bg-blue-500 hover:text-white active:scale-90 disabled:cursor-not-allowed disabled:opacity-40 sm:h-6 sm:w-6 dark:text-blue-400"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(PopularDestinations);
