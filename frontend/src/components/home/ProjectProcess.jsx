import ScrollReveal from "./ScrollReveal";

const steps = [
  {
    number: "01",
    title: "Initial consultation",
    text: "Understand your requirements, project goals and budget.",
  },
  {
    number: "02",
    title: "Site assessment",
    text: "Review the location, site conditions and practical requirements.",
  },
  {
    number: "03",
    title: "Planning & estimation",
    text: "Discuss scope, resources, estimated budget and timeline.",
  },
  {
    number: "04",
    title: "Construction & execution",
    text: "Move forward with organized work and regular communication.",
  },
  {
    number: "05",
    title: "Quality review & handover",
    text: "Review completed work and coordinate the handover.",
  },
];

function ProjectProcess({
  eyebrow = "Our process",
  heading = "A clear path from first conversation to handover.",
  description = "Each stage focuses on project requirements, practical planning and clear communication.",
}) {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#E65F0D]">
            {eyebrow}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 leading-7 text-[#687786]">
            {description}
          </p>
        </ScrollReveal>

        <div className="relative mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          <div
            aria-hidden="true"
            className="absolute bottom-8 left-[1.4rem] top-8 w-px bg-[#D9A066]/60 lg:bottom-auto lg:left-[10%] lg:right-[10%] lg:top-7 lg:h-px lg:w-auto"
          />
          {steps.map((step, index) => (
            <ScrollReveal key={step.number} delay={index * 0.05}>
              <article className="relative flex h-full gap-4 rounded-2xl border border-slate-200 bg-[#F5F3EF] p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6 lg:flex-col lg:border-t-2 lg:border-t-[#F47721]">
                <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F47721]/30 bg-white text-sm font-bold text-[#E65F0D] shadow-sm lg:mb-2">
                  {step.number}
                </div>
                <div>
                  <h3 className="font-bold text-[#102A43]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#687786]">
                    {step.text}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectProcess;
