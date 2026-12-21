import { Link } from "react-router-dom";
import { FiArrowUpRight, FiCheckCircle, FiCompass, FiUsers } from "react-icons/fi";
import ScrollReveal from "./ScrollReveal";

const principles = [
  {
    icon: FiCheckCircle,
    title: "Quality-led work",
    description: "Clear planning, careful execution and practical communication.",
  },
  {
    icon: FiCompass,
    title: "Local expertise",
    description: "A Bihar-focused team familiar with local requirements.",
  },
  {
    icon: FiUsers,
    title: "People first",
    description: "Building lasting relationships with clients and project partners.",
  },
];

function AboutPreview() {
  return (
    <section className="overflow-hidden bg-[#F5F3EF] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:px-8">
        <ScrollReveal className="relative">
          <div className="absolute -left-4 -top-4 h-24 w-24 rounded-tl-[2rem] border-l-2 border-t-2 border-[#F47721]/70 sm:-left-6 sm:-top-6" />
          <img
            src="/images/about-construction.jpg"
            alt="Construction work underway at a building site"
            className="relative h-[330px] w-full rounded-3xl object-cover shadow-[0_24px_70px_rgba(11,31,51,0.16)] sm:h-[460px]"
            loading="lazy"
          />
          <div className="absolute bottom-5 left-5 max-w-[15rem] rounded-2xl border border-white/40 bg-[#0B1F33]/85 p-4 text-white backdrop-blur-md sm:bottom-7 sm:left-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-300">
              Laxmi Construction
            </p>
            <p className="mt-1 text-sm leading-6 text-white/85">
              Construction, consultancy, renovation and labour solutions.
            </p>
          </div>
        </ScrollReveal>

        <div>
          <ScrollReveal>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#E65F0D]">
              About our work
            </p>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#102A43] sm:text-4xl lg:text-5xl">
              Building with purpose. Delivering with confidence.
            </h2>
            <p className="mt-5 leading-7 text-[#687786]">
              Laxmi Construction &amp; Consultation focuses on reliable
              construction, thoughtful project planning and practical
              solutions for residential and commercial requirements.
            </p>
          </ScrollReveal>

          <div className="mt-8 space-y-5">
            {principles.map(({ icon: Icon, title, description }, index) => (
              <ScrollReveal key={title} delay={index * 0.06}>
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#E65F0D] shadow-sm">
                    <Icon aria-hidden="true" size={20} />
                  </span>
                  <div>
                    <h3 className="font-bold text-[#102A43]">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#687786]">
                      {description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <Link
              to="/about"
              className="group mt-8 inline-flex min-h-11 items-center gap-2 rounded-lg font-semibold text-[#102A43] transition-colors hover:text-[#E65F0D]"
            >
              Learn more about us
              <FiArrowUpRight
                aria-hidden="true"
                size={18}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export default AboutPreview;
