import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiClipboard,
  FiHome,
  FiTool,
  FiUsers,
} from "react-icons/fi";
import ScrollReveal from "./ScrollReveal";

const services = [
  {
    title: "Construction",
    description:
      "Well-managed construction for homes and commercial buildings, from foundation to finishing.",
    image: "/images/construction-service.jpg",
    icon: FiHome,
  },
  {
    title: "Consultancy",
    description:
      "Practical advice on planning, budgets, materials and the decisions that shape your project.",
    image: "/images/consultancy-service.jpg",
    icon: FiClipboard,
  },
  {
    title: "Labour Supply",
    description:
      "Professional labour coordination for the worker requirements of your construction site.",
    image: "/images/labour-service.jpg",
    icon: FiUsers,
  },
  {
    title: "Renovation",
    description:
      "Thoughtful repairs and renovations that improve existing spaces without unnecessary disruption.",
    image: "/images/renovation-service.jpg",
    icon: FiTool,
  },
];

function ServicesPreview() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mb-12 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#E65F0D]">
              What we do
            </p>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#102A43] sm:text-4xl lg:text-5xl">
              Construction, thoughtfully planned.
              <span className="block text-[#687786]">
                Support for the work ahead.
              </span>
            </h2>
          </div>
          <Link
            to="/services"
            className="group inline-flex min-h-11 items-center gap-2 self-start font-semibold text-[#102A43] transition-colors hover:text-[#E65F0D] lg:self-auto"
          >
            View all services
            <FiArrowUpRight
              aria-hidden="true"
              size={18}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </ScrollReveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ title, description, image, icon: Icon }, index) => (
            <ScrollReveal key={title} delay={index * 0.06}>
              <article className="group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A066]/70 hover:shadow-xl">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={image}
                    alt={title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F33]/80 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-white backdrop-blur-md">
                    <Icon aria-hidden="true" size={21} />
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-[#102A43]">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#687786]">
                    {description}
                  </p>
                  <Link
                    to="/services"
                    className="group/link mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#E65F0D]"
                  >
                    Learn more
                    <FiArrowUpRight
                      aria-hidden="true"
                      size={16}
                      className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    />
                  </Link>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesPreview;
