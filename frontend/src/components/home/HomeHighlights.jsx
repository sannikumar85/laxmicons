import {
  FiCheckCircle,
  FiClipboard,
  FiMessageCircle,
  FiUsers,
} from "react-icons/fi";
import ScrollReveal from "./ScrollReveal";

const highlights = [
  { icon: FiCheckCircle, title: "Quality-focused workmanship" },
  { icon: FiClipboard, title: "Professional planning" },
  { icon: FiMessageCircle, title: "Transparent communication" },
  { icon: FiUsers, title: "Customer-centered approach" },
];

function HomeHighlights() {
  return (
    <section aria-label="Our commitments" className="bg-[#102A43] py-7 sm:py-8">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-5 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {highlights.map(({ icon: Icon, title }, index) => (
          <ScrollReveal key={title} delay={index * 0.04}>
            <div
              className={`flex h-full items-center justify-center gap-3 px-2 text-center text-sm font-medium text-white/90 sm:px-4 sm:text-base ${
                index % 2 === 1 ? "border-l border-white/15" : ""
              } ${index > 1 ? "lg:border-l lg:border-white/15" : ""}`}
            >
              <Icon aria-hidden="true" className="shrink-0 text-[#F47721]" size={19} />
              <span>{title}</span>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

export default HomeHighlights;
