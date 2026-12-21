import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheckCircle,
  FiCompass,
  FiEye,
  FiHeart,
  FiLayers,
  FiMessageCircle,
  FiShield,
  FiTarget,
  FiTool,
  FiUsers,
} from "react-icons/fi";
import FAQ from "../../components/home/FAQ";
import FeaturedProjects from "../../components/home/FeaturedProjects";
import HomeCTA from "../../components/home/HomeCTA";
import ProjectProcess from "../../components/home/ProjectProcess";
import ScrollReveal from "../../components/home/ScrollReveal";

const capabilities = [
  {
    title: "Civil Construction",
    description:
      "Residential and commercial construction, supported by project planning and quality-focused execution.",
    image: "/images/construction-service.jpg",
    icon: FiLayers,
  },
  {
    title: "Construction Consultancy",
    description:
      "Practical technical guidance, estimates and planning support for project decisions.",
    image: "/images/consultancy-service.jpg",
    icon: FiCompass,
  },
  {
    title: "Skilled Labour Supply",
    description:
      "Labour supply for construction requirements, based on the needs discussed for each site.",
    image: "/images/labour-service.jpg",
    icon: FiUsers,
  },
  {
    title: "Renovation & Improvement",
    description:
      "Renovation and improvements for existing spaces, with attention to the project scope.",
    image: "/images/renovation-service.jpg",
    icon: FiTool,
  },
];

const values = [
  { icon: FiCheckCircle, label: "Quality" },
  { icon: FiHeart, label: "Integrity" },
  { icon: FiMessageCircle, label: "Transparency" },
  { icon: FiShield, label: "Safety" },
  { icon: FiTarget, label: "Accountability" },
  { icon: FiUsers, label: "Customer commitment" },
];

const managementSteps = [
  {
    icon: FiMessageCircle,
    title: "Understand requirements",
    description:
      "Clarify the intended use, project scope and the questions that need discussion.",
  },
  {
    icon: FiTarget,
    title: "Plan and estimate",
    description:
      "Review practical requirements, resources and the information needed for an estimate.",
  },
  {
    icon: FiUsers,
    title: "Coordinate resources",
    description:
      "Discuss the people, materials and responsibilities relevant to the project.",
  },
  {
    icon: FiLayers,
    title: "Monitor execution",
    description:
      "Keep the work aligned with agreed priorities and identify decisions as they arise.",
  },
  {
    icon: FiArrowRight,
    title: "Communicate progress",
    description:
      "Share progress and next steps so project discussions stay clear.",
  },
  {
    icon: FiCheckCircle,
    title: "Review and hand over",
    description:
      "Review completed work and coordinate the project handover.",
  },
];

const aboutQuestions = [
  {
    question: "What services does Laxmi Construction provide?",
    answer:
      "The company lists construction, consultancy, labour supply, renovation and project management services.",
  },
  {
    question: "Do you provide construction consultancy?",
    answer:
      "Yes. Construction consultancy is listed among the company's services. Contact the team to discuss your requirements.",
  },
  {
    question: "Can clients discuss their project before starting?",
    answer:
      "Use the Contact page to share your requirements and begin a discussion with the team.",
  },
  {
    question: "Do you provide labour supply services?",
    answer:
      "Labour supply is listed as a service. Contact the team with your site location and worker requirements to discuss availability.",
  },
  {
    question: "How can I request a project consultation?",
    answer:
      "Send your project details through the Contact page to request a discussion.",
  },
  {
    question: "How can clients contact your team?",
    answer:
      "Use the contact form, phone number or email address listed on the Contact page.",
  },
];

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <ScrollReveal className="max-w-2xl">
      <p
        className={`mb-3 text-sm font-bold uppercase tracking-[0.18em] ${
          light ? "text-orange-300" : "text-[#E65F0D]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl ${
          light ? "text-white" : "text-[#102A43]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 max-w-xl leading-7 ${
            light ? "text-white/75" : "text-[#687786]"
          }`}
        >
          {description}
        </p>
      )}
    </ScrollReveal>
  );
}

export default function About() {
  return (
    <div className="about-page bg-white">
      <section className="relative isolate flex min-h-[620px] items-center overflow-hidden bg-[#D8D2C8] py-24 sm:min-h-[690px] lg:min-h-[740px]">
        <img
          src="/images/projects/project-4.jpg"
          alt="Contemporary residential architecture at dusk"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[58%_center]"
          fetchPriority="high"
          decoding="async"
        />

        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-3xl rounded-3xl border border-white/70 bg-[#F5F3EF]/95 p-6 text-[#102A43] shadow-[0_24px_70px_rgba(11,31,51,0.2)] backdrop-blur-sm sm:p-9 lg:p-11">
            <h1 className="max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-[#102A43] sm:text-5xl lg:text-6xl">
              Building Trust.
              <span className="block text-[#F47721]">
                Creating Spaces. Shaping Tomorrow.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-[#52606D] sm:text-lg sm:leading-8">
              Delivering dependable construction, consultancy and
              infrastructure solutions through thoughtful planning, quality
              execution and lasting partnerships.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#capabilities"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#F47721] px-6 py-3.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#E65F0D]"
              >
                Explore Our Expertise
                <FiArrowRight
                  aria-hidden="true"
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
              <Link
                to="/contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#102A43]/20 bg-white/75 px-6 py-3.5 text-sm font-bold text-[#102A43] transition-colors hover:bg-white"
              >
                Talk to Our Team
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:gap-16 lg:px-8">
          <div>
            <SectionHeading eyebrow="Company overview" title="Who We Are" />
            <p className="mt-5 leading-7 text-[#52606D]">
              Laxmi Construction &amp; Consultation is a construction and
              consultancy company focused on dependable project delivery for
              residential and commercial requirements.
            </p>
            <p className="mt-4 leading-7 text-[#52606D]">
              Its listed capabilities include construction, consultancy,
              labour supply, renovation and project management. The approach
              starts by understanding the project and keeping planning,
              execution and communication connected.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {["Construction", "Consultancy", "Labour supply", "Renovation"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#D8DEE4] bg-[#F5F3EF] px-4 py-2 text-sm font-semibold text-[#183B56]"
                  >
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>
          <ScrollReveal className="relative">
            <div className="absolute -right-3 -top-3 h-24 w-24 rounded-tr-[2rem] border-r-2 border-t-2 border-[#F47721]/75 sm:-right-5 sm:-top-5" />
            <img
              src="/images/about-construction.jpg"
              alt="Construction work at a building site"
              className="relative h-[330px] w-full rounded-3xl object-cover shadow-[0_24px_70px_rgba(11,31,51,0.16)] sm:h-[440px]"
              loading="lazy"
            />
          </ScrollReveal>
        </div>
      </section>

      <section className="overflow-hidden bg-[#F5F3EF] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:px-8">
          <ScrollReveal className="relative">
            <img
              src="/images/consultancy-service.jpg"
              alt="Construction planning documents and site work"
              className="h-[320px] w-full rounded-3xl object-cover sm:h-[440px]"
              loading="lazy"
            />
            <div className="absolute -bottom-5 -right-3 hidden h-28 w-28 rounded-br-[2rem] border-b-2 border-r-2 border-[#F47721]/75 sm:block" />
          </ScrollReveal>
          <div>
            <SectionHeading
              eyebrow="Our story & philosophy"
              title="Built on Trust. Driven by Purpose."
            />
            <p className="mt-5 leading-7 text-[#52606D]">
              Construction shapes the places people live, work and rely on.
              Our philosophy is to understand each project, plan practical
              next steps, coordinate the work and keep communication clear.
            </p>
            <p className="mt-4 leading-7 text-[#52606D]">
              Trust is built through everyday decisions: defining scope,
              discussing options, coordinating people and reviewing the
              result. We focus on dependable work shaped around the client&apos;s
              requirements, without one-size-fits-all promises.
            </p>
            <Link
              to="/contact"
              className="group mt-7 inline-flex min-h-11 items-center gap-2 font-semibold text-[#102A43] transition-colors hover:text-[#E65F0D]"
            >
              Start a conversation
              <FiArrowUpRight
                aria-hidden="true"
                size={18}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What guides us"
            title="Mission, Vision & Core Values"
            description="A clear purpose and shared principles help keep project decisions focused on people and the work itself."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            <ScrollReveal hoverLift>
              <article className="group h-full rounded-2xl border border-slate-200 border-t-2 border-t-[#F47721] bg-[#F5F3EF] p-7 transition-all duration-300 hover:border-[#D9A066] hover:shadow-xl sm:p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#E65F0D] shadow-sm transition-transform duration-300 group-hover:scale-105">
                  <FiTarget aria-hidden="true" size={23} />
                </span>
                <h3 className="mt-6 text-xl font-bold text-[#102A43]">
                  Our Mission
                </h3>
                <p className="mt-3 leading-7 text-[#687786]">
                  To deliver dependable construction and consultancy solutions
                  through thoughtful planning, quality-focused execution and
                  professional collaboration.
                </p>
              </article>
            </ScrollReveal>
            <ScrollReveal delay={0.06} hoverLift>
              <article className="group h-full rounded-2xl border border-white/10 bg-[#102A43] p-7 text-white shadow-[0_18px_50px_rgba(11,31,51,0.16)] transition-shadow duration-300 hover:shadow-2xl sm:p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-orange-300 transition-transform duration-300 group-hover:scale-105">
                  <FiEye aria-hidden="true" size={23} />
                </span>
                <h3 className="mt-6 text-xl font-bold">Our Vision</h3>
                <p className="mt-3 leading-7 text-white/75">
                  To build lasting relationships and contribute to better
                  spaces and infrastructure through responsible and reliable
                  construction practices.
                </p>
              </article>
            </ScrollReveal>
            <ScrollReveal delay={0.12} hoverLift>
              <article className="group h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-xl sm:p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-[#E65F0D] transition-transform duration-300 group-hover:scale-105">
                  <FiShield aria-hidden="true" size={23} />
                </span>
                <h3 className="mt-6 text-xl font-bold text-[#102A43]">
                  Our Core Values
                </h3>
                <ul className="mt-4 grid grid-cols-2 gap-3">
                  {values.map(({ icon: Icon, label }) => (
                    <li
                      key={label}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#52606D]"
                    >
                      <Icon
                        aria-hidden="true"
                        className="shrink-0 text-[#E65F0D]"
                        size={16}
                      />
                      {label}
                    </li>
                  ))}
                </ul>
              </article>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section id="capabilities" className="scroll-mt-24 bg-[#F5F3EF] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Capabilities"
              title="Expertise That Moves Projects Forward"
              description="Practical construction services shaped around project requirements."
            />
            <Link
              to="/services"
              className="group inline-flex min-h-11 items-center gap-2 self-start font-semibold text-[#102A43] transition-colors hover:text-[#E65F0D] md:self-auto"
            >
              View all services
              <FiArrowUpRight
                aria-hidden="true"
                size={18}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map(
              ({ title, description, image, icon: Icon }, index) => (
                <ScrollReveal key={title} delay={index * 0.05} hoverLift>
                  <article className="group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A066] hover:shadow-xl">
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={image}
                        alt={title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F33]/75 via-transparent to-transparent" />
                      <span className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-white backdrop-blur-sm">
                        <Icon aria-hidden="true" size={21} />
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-bold text-[#102A43]">
                        {title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-[#687786]">
                        {description}
                      </p>
                      <Link
                        to="/services"
                        className="group/link mt-4 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#E65F0D]"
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
              ),
            )}
          </div>
        </div>
      </section>

      <ProjectProcess
        eyebrow="Our working approach"
        heading="From Planning to Project Completion"
        description="A five-step process keeps requirements, planning and execution connected."
      />

      <section className="relative isolate overflow-hidden bg-[#0B1F33] py-20 sm:py-24 lg:py-28">
        <img
          src="/images/hero-construction.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-25"
          loading="lazy"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1F33]/95 via-[#0B1F33]/90 to-[#0B1F33]/65" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[.85fr_1.15fr] lg:px-8">
          <SectionHeading
            eyebrow="Quality & safety"
            title="Quality Is Not an Option. It Is Our Commitment."
            description="Responsible execution starts with attention to the details that matter to each project."
            light
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              "Quality-focused workmanship",
              "Material choices considered against project needs",
              "Clear site coordination",
              "Safety-conscious planning",
              "Attention to agreed requirements",
              "Communication and accountability",
            ].map((item, index) => (
              <ScrollReveal key={item} delay={index * 0.04} hoverLift>
                <div className="flex min-h-[68px] items-center gap-3 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm font-medium leading-6 text-white/90 backdrop-blur-sm transition-colors duration-300 hover:border-[#D9A066]/60 hover:bg-white/10">
                  <FiCheckCircle
                    aria-hidden="true"
                    className="shrink-0 text-orange-300"
                    size={18}
                  />
                  {item}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Project management"
                title="Every Project Deserves a Thoughtful Approach"
                description="The details vary by project; a clear sequence helps keep the work understandable from discussion through review."
              />
            </div>
            <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {managementSteps.map(
                ({ icon: Icon, title, description }, index) => (
                  <ScrollReveal key={title} delay={index * 0.04} hoverLift>
                    <article className="flex h-full gap-4 rounded-2xl border border-slate-200 bg-[#F5F3EF] p-5 transition-shadow duration-300 hover:shadow-lg">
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
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      <FeaturedProjects
        eyebrow="Project experience"
        title="Work That Reflects Our Approach"
        description="Explore projects published by our team, with details shown from the existing project records."
      />

      <section className="bg-[#F5F3EF] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[.85fr_1.15fr] lg:gap-16 lg:px-8">
          <div>
            <SectionHeading
              eyebrow="Sustainability & responsibility"
              title="Building Responsibly for Tomorrow"
              description="Responsible construction begins with project-specific choices and a clear understanding of the site."
            />
            <p className="mt-5 max-w-xl leading-7 text-[#52606D]">
              Depending on the scope, planning discussions can include
              efficient resource use, material choices, waste-conscious
              planning and local site conditions. These are considerations,
              not claims of measured environmental achievements.
            </p>
          </div>
          <ScrollReveal className="relative">
            <img
              src="/images/construction-service.jpg"
              alt="Construction site with a crane and building structure"
              className="h-[320px] w-full rounded-3xl object-cover sm:h-[420px]"
              loading="lazy"
            />
            <div className="absolute -bottom-4 left-4 max-w-xs rounded-xl border border-white/60 bg-white/95 p-4 shadow-lg backdrop-blur-sm sm:left-7">
              <p className="text-sm font-bold text-[#102A43]">
                Practical decisions, project by project.
              </p>
              <p className="mt-1 text-xs leading-5 text-[#687786]">
                Discuss site conditions and material requirements with the
                team.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <FAQ
        eyebrow="Getting to know us"
        heading="Frequently Asked Questions"
        description="A few useful answers about our services and how to get in touch."
        items={aboutQuestions}
        idPrefix="about"
      />

      <HomeCTA
        eyebrow="Start a conversation"
        title="Have a Project in Mind?"
        description="Let's discuss your requirements and explore the right construction solution for your project."
        primaryLabel="Discuss Your Project"
        secondaryLabel="Contact Our Team"
      />
    </div>
  );
}
