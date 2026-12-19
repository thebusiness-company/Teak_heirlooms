import { useState, useEffect, useRef, useCallback } from "react";
import PropTypes from "prop-types";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import interiorbanner1 from "../../../src/assets/images/interiordesign/interiorbanner1.webp";
import interiorbanner2 from "../../../src/assets/images/interiordesign/interiorbanner2.webp";
import interiorbanner3 from "../../../src/assets/images/interiordesign/interiorbanner3.webp";
import interiorbanner4 from "../../../src/assets/images/interiordesign/interiorbanner4.webp";

   const heroImages = [
     interiorbanner1,
     interiorbanner2,
     interiorbanner3,
     interiorbanner4,
   ];

   const HERO_SLIDES = [
     {
       id: "interiorbanner-1",
       src: heroImages[3],
       alt: "Teak-furnished living space (placeholder)",
     },
     {
       id: "interiorbanner-2",
       src: heroImages[1],
       alt: "Bedroom with teak detailing (placeholder)",
     },
     {
       id: "interiorbanner-3",
       src: heroImages[2],
       alt: "Dining area with teak table (placeholder)",
     },
     {
       id: "interiorbanner-4",
       src: heroImages[0],
       alt: "Study with teak joinery (placeholder)",
     },
   ];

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
       if (typeof window === "undefined" || !window.matchMedia) return undefined;
       const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
       const update = () => setReduced(mq.matches);
       update();
       mq.addEventListener("change", update);
       return () => mq.removeEventListener("change", update);
     }, []);
     return reduced;
   }

   function Photo({ src, alt, index = 0, eager = false, className = "" }) {
     if (src) {
       return (
         <img
           src={src}
           alt={alt}
           loading={eager ? "eager" : "lazy"}
           className={`h-full w-full object-cover ${className}`}
         />
       );
     }
     return (
       <div
         role="img"
         aria-label={`${alt} — temporary placeholder`}
         className={`flex h-full w-full items-end justify-start p-4 ${className}`}
         style={{
           background: PLACEHOLDER_TONES[index % PLACEHOLDER_TONES.length],
         }}
       >
         <span className="text-xs text-white/60" >
           Image placeholder: add approved photo
         </span>
       </div>
     );
   }

const InteriorHero = ( { galleryRef, contactRef } ) => {

    const reduced = usePrefersReducedMotion();
    const heroSliderRef = useRef(null);
    const [heroIndex, setHeroIndex] = useState(0);
    
      const scrollTo = useCallback(
        (ref) => {
          ref.current?.scrollIntoView({
            behavior: reduced ? "auto" : "smooth",
            block: "start",
          });
        },
        [reduced],
      );

  const heroSettings = {
    fade: true,
    infinite: true,
    speed: reduced ? 0 : 1100,
    autoplay: !reduced,
    autoplaySpeed: 5500,
    pauseOnHover: true,
    arrows: false,
    dots: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    beforeChange: (_, next) => setHeroIndex(next),
  };

  return (
    <div className="th-interior">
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
      `}</style>
      {/* ============================ 1. HERO ============================ */}
      <section
        aria-label="Interior design introduction"
        className="th-hero relative h-[88svh] min-h-[560px] w-full bg-[#1f2922] text-white"
      >
        <Slider ref={heroSliderRef} {...heroSettings}>
          {HERO_SLIDES.map((s, i) => (
            <div key={s.id} className="h-full">
              <div className="h-[88svh] min-h-[560px] w-full">
                <Photo src={s.src} alt={s.alt} index={i} eager={i === 0} />
              </div>
            </div>
          ))}
        </Slider>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1a0100]/85 via-[#1a0100]/30 to-transparent"
        />

        <div className="absolute inset-x-0 bottom-0 mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 pb-12 md:px-12 md:pb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-light leading-[1.02] sm:text-6xl lg:text-8xl font-infant">
              Interiors that grow old beautifully
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
              Thoughtfully designed interiors, timeless teak furniture and
              carefully chosen details - bringing your home together
              beautifully.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <button
                type="button"
                onClick={() => scrollTo(galleryRef)}
                className="bg-[#9C0300] px-8 py-4 text-base text-white transition-colors duration-300 hover:bg-[#360100] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer"
              >
                Explore the gallery
              </button>
              <button
                type="button"
                onClick={() => scrollTo(contactRef)}
                className="text-base underline underline-offset-8 decoration-white/50 transition-colors hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer"
              >
                Book a consultation
              </button>
            </div>
          </div>

          <div
            className="flex gap-3"
            role="group"
            aria-label="Hero image selector"
          >
            {HERO_SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => heroSliderRef.current?.slickGoTo(i)}
                aria-label={`Show image ${i + 1} of ${HERO_SLIDES.length}`}
                aria-current={heroIndex === i ? "true" : undefined}
                className="group flex h-8 w-10 items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span
                  className={`block h-[2px] w-full transition-all duration-500 ${
                    heroIndex === i
                      ? "bg-white"
                      : "bg-white/40 group-hover:bg-white/70"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </section>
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

InteriorHero.propTypes = {
  galleryRef: PropTypes.shape({
    current: PropTypes.instanceOf(Element),
  }),
  contactRef: PropTypes.shape({
    current: PropTypes.instanceOf(Element),
  }),
};

export default InteriorHero;
