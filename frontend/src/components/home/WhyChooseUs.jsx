import {
  FiClock,
  FiEdit3,
  FiMessageCircle,
  FiShield,
} from "react-icons/fi";
import ScrollReveal from "./ScrollReveal";

const reasons = [
  {
    icon: FiShield,
    title: "Quality-focused workmanship",
    description:
      "Attention to materials and workmanship helps keep the finished work aligned with the agreed scope.",
  },
  {
    icon: FiEdit3,
    title: "Thoughtful project planning",
    description:
      "Discuss scope, resources and practical requirements before work moves ahead.",
  },
  {
    icon: FiClock,
    title: "Transparent progress updates",
    description:
      "Keep up with the work in progress, decisions needed and upcoming steps.",
  },
  {
    icon: FiMessageCircle,
    title: "Clear communication",
    description:
      "Have a direct conversation about requirements, questions and project decisions.",
  },
];

function WhyChooseUs() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <ScrollReveal className="relative">
          <div className="overflow-hidden rounded-3xl">
            <img
              src="/images/hero-construction.jpg"
              alt="Construction work at a building site"
              className="h-[300px] w-full object-cover transition-transform duration-700 hover:scale-[1.02] sm:h-[500px]"
              loading="lazy"
            />
          </div>
        </ScrollReveal>

        <div>
          <ScrollReveal>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#E65F0D]">
              Why Laxmi Construction
            </p>
            <h2 className="text-3xl font-bold leading-tight text-[#102A43] sm:text-4xl lg:text-5xl">
              Built on trust. Driven by quality.
              <span className="block text-[#687786]">
                Through thoughtful work.
              </span>
            </h2>
            <p className="mt-6 max-w-xl leading-7 text-[#687786]">
              A successful project needs more than a good plan. It needs
              people who listen, take responsibility and keep you informed.
            </p>
          </ScrollReveal>

          <div className="mt-9 grid gap-6 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, description }, index) => (
              <ScrollReveal key={title} delay={index * 0.06}>
                <article className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#E65F0D]">
                    <Icon aria-hidden="true" size={20} />
                  </span>
                  <div>
                    <h3 className="font-bold text-[#102A43]">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#687786]">
                      {description}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
