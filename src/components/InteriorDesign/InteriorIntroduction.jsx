import react from "react";
import intro1 from "../../assets/images/interiordesign/intro1.webp";
import intro2 from "../../assets/images/interiordesign/intro2.webp";

const InteriorIntroduction = () => {
  return (
    <section
      id="about-interior-design"
      className="th-interior overflow-hidden bg-[#F7F5F0] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Main Editorial Layout */}
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Text Content */}
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9C0300] sm:text-xs">
              <span className="h-px w-8 bg-[#9C0300]" />
              The Art of Thoughtful Living
            </span>

            <h2 className="mt-7 font-serif text-4xl leading-[1.15] tracking-tight text-[#302C27] sm:text-5xl lg:text-[3.8rem]">
              Spaces That Feel
              <span
                className="block italic 
              text-[#3b493f]
              "
              >
                Beautifully Yours.
              </span>
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-8 text-[#686158] sm:text-base">
              At Teak Heirlooms, we believe exceptional interior design begins
              with understanding how you live. Specialising in luxury
              residential interiors, we bring together thoughtful space
              planning, timeless materials and considered details to create
              spaces that feel personal, balanced and effortlessly welcoming.
            </p>

            <p className="mt-4 max-w-lg text-sm leading-8 text-[#686158] sm:text-base">
              From inviting living rooms and restful bedrooms to functional
              kitchens and elegant dining spaces, every corner is an opportunity
              to create something meaningful through refined design and
              carefully curated details.
            </p>

            {/* Editorial Detail */}
            {/* <div className="mt-9 flex items-center gap-4">
              <span className="h-px w-10 bg-[#B7A48B]" />
              <span className="font-serif text-sm italic text-[#8A765F]">
                Designed with intention. Made to feel like home.
              </span>
            </div> */}
          </div>

          {/* Image Composition */}
          <div className="relative pb-12 pl-0 sm:pl-8">
            {/* Main Interior Image */}
            <div className="relative aspect-[4/5] overflow-hidden bg-[#E7E0D6] sm:aspect-[5/4]">
              <img
                src={intro1}
                alt="Thoughtfully designed contemporary residential interior"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Secondary Detail Image */}
            <div className="absolute bottom-0 left-0 w-[42%] border-[6px] border-[#F7F5F0] bg-[#E7E0D6] sm:w-[38%]">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={intro2}
                  alt="Close-up of refined furniture and interior detailing"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Decorative Label */}
            <div className="absolute right-0 top-5 bg-[#F7F5F0] px-4 py-3 sm:right-0">
              <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-[#947A5E]">
                Thoughtful Spaces
              </span>
            </div>
          </div>
        </div>

        {/* Design Themes */}
        <div className="mt-20 border-t border-[#DED8CE] pt-7 lg:mt-24">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
            {[
              {
                number: "01",
                title: "Considered Spaces",
                description:
                  "Intelligent layouts and thoughtful space planning for elevated living",
              },
              {
                number: "02",
                title: "Timeless Materials",
                description:
                  "A considered balance of luxurious textures, finishes and colours.",
              },
              {
                number: "03",
                title: "Personal Details",
                description:
                  "Interiors shaped around individual lifestyles, with thoughtfully curated details.",
              },
            ].map((item) => (
              <div key={item.number} className="flex gap-4">
                <span className="pt-1 font-serif text-sm italic text-[#A18B70]">
                  {item.number}
                </span>

                <div>
                  <h3 className="font-serif text-lg text-[#302C27]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-[#777067] sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteriorIntroduction;
