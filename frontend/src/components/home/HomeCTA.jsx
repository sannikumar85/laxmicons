import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import ScrollReveal from "./ScrollReveal";

function HomeCTA({
  eyebrow = "Start your project",
  title = "Have a project in mind?",
  description = "Share your construction requirements with us. Let's discuss your project and explore the right way forward.",
  primaryLabel = "Request a Consultation",
  secondaryLabel = "Explore Our Projects",
}) {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-3xl bg-[#0B1F33] px-5 py-12 sm:px-10 sm:py-16 lg:px-16">
            <img
              src="/images/hero-construction.jpg"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-25"
              loading="lazy"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0B1F33] via-[#0B1F33]/90 to-[#0B1F33]/45"
            />

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1fr_auto]">
              <div>
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-orange-300">
                  {eyebrow}
                </p>
                <h2 className="max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                  {title}
                </h2>
                <p className="mt-5 max-w-xl leading-7 text-slate-200">
                  {description}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link
                  to="/contact"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#F47721] px-6 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#E65F0D]"
                >
                  {primaryLabel}
                  <FiArrowRight
                    aria-hidden="true"
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
                <Link
                  to="/projects"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  {secondaryLabel}
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default HomeCTA;
