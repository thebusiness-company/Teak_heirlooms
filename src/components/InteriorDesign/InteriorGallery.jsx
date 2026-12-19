import { useState, useEffect, useRef } from "react";
import PropTypes from "prop-types";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import contemporary from "../../assets/images/interiordesign/contemporary.webp";
import classicTeak from "../../assets/images/interiordesign/teak.webp";
import colonial from "../../assets/images/interiordesign/colonial.webp";
import minimal from "../../assets/images/interiordesign/minimal.webp";
import heritage from "../../assets/images/interiordesign/heritage.webp";
import living from "../../assets/images/interiordesign/living.webp";
import bedroom from "../../assets/images/interiordesign/bedroom.webp";
import dining from "../../assets/images/interiordesign/dining.webp";
import study from "../../assets/images/interiordesign/study.webp";
import foyer from "../../assets/images/interiordesign/foyer.webp";
import kitchen from "../../assets/images/interiordesign/kitchen.webp";

const STYLE_ITEMS = [
  {
    id: "contemporary",
    title: "Contemporary",
    note: "Clean lines and refined forms, anchored by warm teak.",
    src: contemporary,
  },
  {
    id: "classic-teak",
    title: "Classic Teak",
    note: "Intricate carving and rich finishes rooted in timeless elegance.",
    src: classicTeak,
  },
  {
    id: "colonial",
    title: "Colonial",
    note: "Elegant proportions and beautifully crafted timber details.",
    src: colonial,
  },
  {
    id: "minimal",
    title: "Minimal",
    note: "Understated spaces where every carefully chosen piece matters.",
    src: minimal,
  },
  {
    id: "heritage",
    title: "Heritage",
    note: "Inspired by traditional homes and timeless craftsmanship.",
    src: heritage,
  },
];

const ROOM_ITEMS = [
  {
    id: "living",
    title: "Living Room",
    note: "Thoughtfully arranged seating, statement consoles and ambient lighting.",
    src: living,
  },
  {
    id: "bedroom",
    title: "Bedroom",
    note: "Refined furnishings and considered storage for restful spaces.",
    src: bedroom,
  },
  {
    id: "dining",
    title: "Dining Room",
    note: "Elegant dining tables and sideboards made for memorable gatherings.",
    src: dining,
  },
  {
    id: "study",
    title: "Study Room",
    note: "Beautifully crafted desks and shelving for inspired workspaces.",
    src: study,
  },
  {
    id: "foyer",
    title: "Foyer",
    note: "Welcoming entrances defined by timeless wood and elegant details.",
    src: foyer,
  },
  {
    id: "kitchen",
    title: "Kitchen",
    note: "Functional layouts complemented by refined finishes and warmth.",
    src: kitchen,
  },
];

const GALLERY_MODES = {
  style: {
    label: "Browse by Style",
    heading: "Find the style that feels like home",
    items: STYLE_ITEMS,
  },
  room: {
    label: "Browse by Room",
    heading: "See how teak lives in every room",
    items: ROOM_ITEMS,
  },
};

   const PLACEHOLDER_TONES = [
     "linear-gradient(135deg,#3b493f 0%,#1f2922 100%)",
     "linear-gradient(135deg,#360100 0%,#1a0100 100%)",
     "linear-gradient(135deg,#4a5a4e 0%,#2a362d 100%)",
     "linear-gradient(135deg,#5a1a14 0%,#2a0b08 100%)",
     "linear-gradient(135deg,#2f3b33 0%,#161d18 100%)",
   ];

   function usePrefersReducedMotion() {
     const [reduced, setReduced] = useState(false);
     useEffect(() => {
       if (typeof window === "undefined" || !window.matchMedia)
         return undefined;
       const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
       const update = () => setReduced(mq.matches);
       update();
       mq.addEventListener("change", update);
       return () => mq.removeEventListener("change", update);
     }, []);
     return reduced;
   }


function Photo({ src, alt, index = 0, eager = false, className = "" }) {
  return (
    <div
      className={`photo-frame flex h-full w-full items-center justify-center overflow-hidden ${className}`}
      style={{
        "--photo-bg": PLACEHOLDER_TONES[index % PLACEHOLDER_TONES.length],
      }}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          className="h-full w-full object-cover sm:aspect-[4/5] sm:h-full sm:w-auto sm:max-w-full"
        />
      ) : (
        <div
          role="img"
          aria-label={`${alt} — temporary placeholder`}
          className="flex h-full w-full items-end justify-start p-4"
          style={{
            background: PLACEHOLDER_TONES[index % PLACEHOLDER_TONES.length],
          }}
        >
          <span className="text-xs text-white/60">
            Image placeholder: add approved photo
          </span>
        </div>
      )}
    </div>
  );
}

const InteriorGallery = ( { galleryRef } ) => {
      const gallerySliderRef = useRef(null);
    const [mode, setMode] = useState("style"); // "style" | "room"
    const [activeSlide, setActiveSlide] = useState(0);
    const reduced = usePrefersReducedMotion();
    const [selectedPhoto, setSelectedPhoto] = useState(null);

    useEffect(() => {
      if (!selectedPhoto) return;

      const handleKeyDown = (event) => {
        if (event.key === "Escape") setSelectedPhoto(null);
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }, [selectedPhoto]);

        const current = GALLERY_MODES[mode];
      
      
        const switchMode = (next) => {
          if (next === mode) return;
          setMode(next);
          setActiveSlide(0);
        };

    const gallerySettings = {
    centerMode: true,
    centerPadding: "18%",
    infinite: false,
    speed: reduced ? 0 : 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    dots: false,
    swipeToSlide: true,
    beforeChange: (_, next) => setActiveSlide(next),
    responsive: [
      { breakpoint: 1024, settings: { centerPadding: "12%" } },
      { breakpoint: 640, settings: { centerPadding: "7%" } },
    ],
  };

  return (
    <div className="th-interior">
      {/* ============================ 2. GALLERY ============================ */}
      <style>{`
        .th-interior .th-hero .slick-slider,
        .th-interior .th-hero .slick-list,
        .th-interior .th-hero .slick-track,
        .th-interior .th-hero .slick-slide,
        .th-interior .th-hero .slick-slide > div { height: 100%; }
        .th-interior .th-gal .slick-list { overflow: visible; }
        .th-interior .th-gal .slick-slide { padding: 0 0.5rem; }
        @media (min-width: 768px) { .th-interior .th-gal .slick-slide { padding: 0 1rem; } }
        .th-interior .th-gal .slick-track { display: flex; }
        .th-interior .th-slide {
          transform: scale(0.9); opacity: 0.45;
          transition: transform .6s ease, opacity .6s ease;
        }
        .th-interior .th-slide.is-active { transform: scale(1); opacity: 1; }
        .th-interior .th-swap { animation: thSwap .55s ease both; }
        @keyframes thSwap { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) {
          .th-interior .th-slide, .th-interior .th-swap { transition: none; animation: none; }
        }
          .th-interior .photo-frame {
  background: transparent;
}

@media (min-width: 640px) {
  .th-interior .photo-frame {
    background: var(--photo-bg);
  }
}
      `}</style>
      <section
        ref={galleryRef}
        id="gallery"
        aria-labelledby="gallery-heading"
        className="th-gal scroll-mt-4 overflow-hidden bg-[#3b493f] py-20 text-white md:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[570px] xl:max-w-2xl">
              <h2
                id="gallery-heading"
                key={mode}
                aria-live="polite"
                className="th-swap text-4xl font-light leading-tight md:text-6xl font-infant"
              >
                {current.heading}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75">
                {/* Explore our interiors by the look you love or the room you are
                planning. Categories and images shown are placeholders until the
                final content is approved. */}
                Explore interior design styles and thoughtfully furnished
                spaces, brought together with timeless furniture and considered
                details.
              </p>
            </div>

            <div
              role="group"
              aria-label="Gallery view"
              className="inline-flex w-full self-start border border-white/30 p-1 sm:w-auto"
            >
              {Object.entries(GALLERY_MODES).map(([key, m]) => {
                const on = mode === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={on}
                    onClick={() => switchMode(key)}
                    className={`flex-1 px-5 py-3 text-sm transition-colors duration-300 sm:flex-none sm:px-7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer ${
                      on
                        ? "bg-[#faf7f2] text-[#360100]"
                        : "text-white/80 hover:bg-white/10"
                    }`}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 md:mt-16">
          <div key={mode} className="th-swap">
            <Slider ref={gallerySliderRef} {...gallerySettings}>
              {current.items.map((item, i) => (
                <div key={item.id}>
                  <figure
                    className={`th-slide ${activeSlide === i ? "is-active" : ""}`}
                    inert={activeSlide !== i}
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden sm:aspect-[16/10]">
                      <button
                        type="button"
                        tabIndex={activeSlide === i ? 0 : -1}
                        onClick={() => setSelectedPhoto(item)}
                        aria-label={`View ${item.title} interior image`}
                        className="block h-full w-full cursor-zoom-in"
                      >
                        <Photo
                          src={item.src}
                          alt={`${item.title} interior`}
                          index={i}
                        />
                      </button>
                    </div>
                  </figure>
                </div>
              ))}
            </Slider>
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-6 px-6 sm:flex-row sm:items-end sm:justify-between md:px-12">
          <div
            key={`${mode}-${activeSlide}`}
            className="th-swap max-w-md"
            aria-live="polite"
          >
            <p className="text-3xl font-light md:text-4xl">
              {current.items[activeSlide]?.title}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              {current.items[activeSlide]?.note}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-white/70">
              {activeSlide + 1} of {current.items.length}
            </span>
            <button
              type="button"
              onClick={() => gallerySliderRef.current?.slickPrev()}
              disabled={activeSlide === 0}
              aria-label="Previous image"
              className="flex h-12 w-12 items-center justify-center border border-white/40 transition-colors hover:bg-white hover:text-[#360100] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => gallerySliderRef.current?.slickNext()}
              disabled={activeSlide === current.items.length - 1}
              aria-label="Next image"
              className="flex h-12 w-12 items-center justify-center border border-white/40 transition-colors hover:bg-white hover:text-[#360100] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </section>
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedPhoto.title} interior image`}
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedPhoto(null)}
            aria-label="Close image"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-3xl leading-none text-white transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white cursor-pointer"
          >
            &times;
          </button>

          <img
            src={selectedPhoto.src}
            alt={`${selectedPhoto.title} interior`}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[80vh] max-w-full object-contain"
          />
        </div>
      )}
    </div>
  );
}

Photo.propTypes = {
  src: PropTypes.string,
  alt: PropTypes.string.isRequired,
  index: PropTypes.number,
  eager: PropTypes.bool,
  className: PropTypes.string,
};

InteriorGallery.propTypes = {
  galleryRef: PropTypes.shape({
    current: PropTypes.instanceOf(Element),
  }),
};

export default InteriorGallery;
