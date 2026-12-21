import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FiPlus } from "react-icons/fi";
import ScrollReveal from "./ScrollReveal";

const questions = [
  {
    question: "What types of construction projects do you handle?",
    answer:
      "The company lists construction services for residential and commercial requirements. Share your project scope so the team can discuss a suitable approach.",
  },
  {
    question: "Do you provide residential and commercial construction?",
    answer:
      "Yes. Residential and commercial construction are included in the services described by Laxmi Construction.",
  },
  {
    question: "How can I request a construction quotation?",
    answer:
      "Use the contact form to share your requirements, or contact the team directly. Include your site location and project scope to help start the discussion.",
  },
  {
    question: "Do you provide labour supply services?",
    answer:
      "Labour supply is listed as a service. Contact the team with your site location and worker requirements to discuss availability.",
  },
  {
    question: "Do you offer renovation services?",
    answer:
      "Yes. Renovation is listed among the company services. Contact the team to discuss the space and improvements you have in mind.",
  },
  {
    question: "How is a construction project estimate prepared?",
    answer:
      "Estimates depend on the project scope and site requirements. Share the relevant details with the team to discuss the information needed for your project.",
  },
  {
    question: "How can I contact your team?",
    answer:
      "Send a message through the contact form or use the phone and email details listed on the Contact page.",
  },
];

function FAQ({
  eyebrow = "Frequently asked questions",
  heading = "A few helpful details before we begin.",
  description = "Have a question that is not covered here? Our team can help you discuss the next steps for your project.",
  items = questions,
  idPrefix = "home",
}) {
  const [openIndex, setOpenIndex] = useState(null);
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:gap-16 lg:px-8">
        <ScrollReveal className="lg:sticky lg:top-32 lg:self-start">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#E65F0D]">
            {eyebrow}
          </p>
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#102A43] sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 leading-7 text-[#687786]">
            {description}
          </p>
        </ScrollReveal>

        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {items.map(({ question, answer }, index) => {
            const isOpen = openIndex === index;
            const panelId = `${idPrefix}-faq-answer-${index}`;

            return (
              <ScrollReveal key={question} delay={index * 0.025}>
                <div className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex min-h-16 w-full items-center justify-between gap-5 py-4 text-left font-semibold text-[#102A43] transition-colors hover:text-[#E65F0D]"
                  >
                    <span>{question}</span>
                    <FiPlus
                      aria-hidden="true"
                      size={20}
                      className={`shrink-0 text-[#E65F0D] transition-transform duration-200 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        key={panelId}
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          reduceMotion
                            ? undefined
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: reduceMotion ? 0 : 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-5 pr-8 text-sm leading-7 text-[#687786]">
                          {answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
