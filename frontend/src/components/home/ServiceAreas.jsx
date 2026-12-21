import { FiMapPin } from "react-icons/fi";
import { COMPANY_CONTACT } from "../../utils/constants";
import ScrollReveal from "./ScrollReveal";

function ServiceAreas() {
  return (
    <section className="bg-[#F5F3EF] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#E65F0D]">
            Where to find us
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl">
            Construction solutions across our service areas.
          </h2>
          <p className="mt-4 leading-7 text-[#687786]">
            Contact us with your site location to confirm project availability.
          </p>
        </ScrollReveal>

        <ScrollReveal className="mx-auto mt-8 max-w-md">
          <div className="flex items-center gap-4 rounded-2xl border border-[#D8DEE4] bg-white p-5 shadow-sm">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#E65F0D]">
              <FiMapPin aria-hidden="true" size={22} />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#687786]">
                Listed contact location
              </p>
              <h3 className="mt-1 font-bold text-[#102A43]">
                {COMPANY_CONTACT.address}
              </h3>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default ServiceAreas;
