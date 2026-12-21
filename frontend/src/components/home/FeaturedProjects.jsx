import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiMapPin } from "react-icons/fi";
import projectService from "../../services/projectService";
import { assetUrl } from "../../utils/assetUrl";
import ScrollReveal from "./ScrollReveal";

const internalDescription =
  /this is the (?:1st|first) project from my side|this is nhai project from the all side of user/i;

function getDescription(description) {
  const cleanedDescription = description?.trim();
  if (!cleanedDescription || internalDescription.test(cleanedDescription)) {
    return "View the project page for the details published by our team.";
  }
  return cleanedDescription;
}

function FeaturedProjects({
  eyebrow = "Selected work",
  title = "Projects That Reflect Our Work.",
  description = "Explore selected construction projects and discover the work behind every development.",
}) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    projectService
      .getProjects({ limit: 3 })
      .then((response) => {
        if (active) setProjects(response?.data?.projects || []);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || "Unable to load projects.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="bg-[#F5F3EF] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <ScrollReveal className="max-w-2xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#E65F0D]">
              {eyebrow}
            </p>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#102A43] sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-[#687786]">
              {description}
            </p>
          </ScrollReveal>
          <Link
            to="/projects"
            className="group inline-flex min-h-11 items-center gap-2 self-start font-semibold text-[#102A43] transition-colors hover:text-[#E65F0D] md:self-auto"
          >
            View all projects
            <FiArrowUpRight
              aria-hidden="true"
              size={18}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {error ? (
          <p
            role="status"
            className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            {error}
          </p>
        ) : loading ? (
          <div className="grid gap-5 md:grid-cols-3" aria-label="Loading projects">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="h-[320px] animate-pulse rounded-2xl bg-slate-200"
              />
            ))}
          </div>
        ) : projects.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">
            <h3 className="text-lg font-semibold text-[#102A43]">
              Our portfolio is being updated
            </h3>
            <p className="mt-2 text-sm text-[#687786]">
              Please visit again soon to see projects added by our team.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
            {projects.map((project, index) => (
              <ScrollReveal
                key={project._id}
                className={index === 0 ? "lg:col-span-7" : "lg:col-span-5"}
                delay={index * 0.06}
              >
                <Link
                  to={`/projects/${project._id}`}
                  className={`group relative isolate block min-h-[300px] overflow-hidden rounded-2xl bg-[#183B56] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:min-h-[350px] ${
                    index === 0 ? "lg:min-h-[470px]" : "lg:min-h-[225px]"
                  }`}
                >
                  {project.image ? (
                    <img
                      src={assetUrl(project.image)}
                      alt={project.title}
                      className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                  ) : (
                    <div className="absolute inset-0 -z-10 flex items-center justify-center bg-[#183B56] text-sm text-white/70">
                      Project image unavailable
                    </div>
                  )}
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0B1F33]/95 via-[#0B1F33]/25 to-transparent" />

                  {project.category && (
                    <span className="absolute left-5 top-5 rounded-full bg-[#F5F3EF] px-3 py-1.5 text-xs font-semibold text-[#183B56]">
                      {project.category}
                    </span>
                  )}
                  {project.status && (
                    <span className="absolute left-5 top-[3.55rem] rounded-full border border-white/30 bg-[#0B1F33]/65 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                      {project.status}
                    </span>
                  )}

                  <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#102A43] transition-colors group-hover:bg-[#F47721] group-hover:text-white">
                    <FiArrowUpRight aria-hidden="true" size={18} />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <h3 className="text-xl font-semibold text-white sm:text-2xl">
                      {project.title}
                    </h3>
                    {project.location && (
                      <p className="mt-2 inline-flex items-center gap-2 text-sm text-white/80">
                        <FiMapPin aria-hidden="true" size={14} />
                        {project.location}
                      </p>
                    )}
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-white/75">
                      {getDescription(project.description)}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors group-hover:text-orange-300">
                      View Project Details
                      <FiArrowUpRight aria-hidden="true" size={16} />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default FeaturedProjects;
