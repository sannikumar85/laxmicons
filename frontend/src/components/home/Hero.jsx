import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

function Hero() {
  return (
    <section
      className="relative flex min-h-[680px] items-center overflow-hidden bg-[#0B1F33] sm:min-h-[740px] lg:min-h-[790px]"
    >
      {/* =====================================================
          BACKGROUND IMAGE
      ====================================================== */}

      <div className="absolute inset-0">

        <img
          src="/images/homeland.jpg"
          alt="Cable-stayed bridge spanning a river at sunset"
          className="h-full w-full object-cover object-[58%_center]"
          fetchPriority="high"
          decoding="async"
        />

      </div>

      {/* =====================================================
          MAIN CONTENT
      ====================================================== */}

      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F33]/95 via-[#0B1F33]/75 to-[#0B1F33]/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F33]/45 via-transparent to-[#0B1F33]/10" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 pb-12 pt-32 sm:px-6 sm:pb-14 sm:pt-36 lg:px-8 lg:pb-16 lg:pt-32">

        <div className="max-w-3xl xl:max-w-[48rem]">

          {/* =================================================
              EYEBROW
          ================================================== */}

          <div className="hero-item hero-delay-0">

            <div className="inline-flex items-center border-l-2 border-orange-500 pl-3">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/85">
                Civil engineering &amp; construction
              </span>
            </div>

          </div>

          {/* =================================================
              MAIN HEADING
          ================================================== */}

          <h1
            className="
              hero-item
              hero-delay-1
              mt-5
              max-w-2xl
              text-[2.65rem]
              leading-[1.08]
              tracking-[-0.035em]
              font-bold
              text-white
              sm:text-[3.75rem]
              lg:text-[4.5rem]
            "
          >

            Building tomorrow.
            <span className="block text-[#F47721]">Creating lasting value.</span>

          </h1>

          {/* =================================================
              DESCRIPTION
          ================================================== */}

          <p
            className="
              hero-item
              hero-delay-2
              mt-6
              max-w-2xl
              text-sm
              leading-7
              text-slate-100

              sm:text-base
              sm:leading-8

              lg:text-lg
            "
          >
            From thoughtful planning to reliable execution, we deliver
            construction and consultancy solutions designed around your needs.
          </p>

          {/* =================================================
              CTA BUTTONS
          ================================================== */}

          <div
            className="
              hero-item
              hero-delay-3
              mt-7
              flex
              flex-col
              gap-3

              sm:flex-row
              sm:gap-4
            "
          >

            {/* Primary CTA */}

            <Link
              to="/contact"
              className="
                group
                inline-flex
                min-h-12
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-[#F47721]
                px-6
                py-3.5
                text-sm
                font-bold
                text-white

                shadow-lg
                shadow-orange-950/20

                transition-all
                duration-200
                ease-out

                hover:-translate-y-0.5
                hover:bg-[#E65F0D]
                hover:shadow-xl
                hover:shadow-orange-500/20

                active:translate-y-0
              "
            >

              <span>Discuss Your Project</span>

              <FiArrowRight
                size={18}
                className="
                  transition-transform
                  duration-200
                  group-hover:translate-x-1
                "
              />

            </Link>

            {/* Secondary CTA */}

            <Link
              to="/projects"
              className="
                group
                inline-flex
                min-h-12
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-white/35
                bg-white/10
                px-6
                py-3.5
                text-sm
                font-bold
                text-white
                backdrop-blur-sm

                transition-all
                duration-200
                ease-out

                hover:-translate-y-0.5
                hover:border-white/40
                hover:bg-white/20

                active:translate-y-0
              "
            >

              <span>Explore Our Projects</span>

            </Link>

          </div>

          {/* =================================================
              TRUST FEATURES
          ================================================== */}

          <div className="hero-item hero-delay-4 mt-9 grid max-w-3xl gap-3 border-t border-white/20 pt-5 text-sm text-white/90 sm:grid-cols-3">
            <span>Residential &amp; commercial expertise</span>
            <span>Professional project planning</span>
            <span>Quality-focused execution</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;
