import { Link } from "react-router-dom";
import logo from "../../assets/logos/logo1-optimized.png";
import { COMPANY_CONTACT } from "../../utils/constants";

import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiArrowUpRight,
  FiArrowUp,
} from "react-icons/fi";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1F33] text-white">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================= MAIN FOOTER ================= */}

        <div className="py-14 sm:py-16 lg:py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* ================= COMPANY ================= */}

          <div className="sm:col-span-2 lg:col-span-1">

            <Link
              to="/"
              className="inline-block"
            >
              <img
                src={logo}
                alt="Laxmi Construction"
                className="w-44 sm:w-48 h-auto object-contain"
                loading="lazy"
              />
            </Link>

            <p className="mt-5 text-sm text-slate-300 leading-7 max-w-sm">
              Building reliable spaces with quality construction,
              expert planning and professional consultancy.
            </p>

            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-orange-300 transition hover:text-white"
            >
              Discuss a project
              <FiArrowUpRight aria-hidden="true" size={16} />
            </Link>

          </div>

          {/* ================= QUICK LINKS ================= */}

          <div>

            <h3 className="text-base font-bold text-white mb-5">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3">

              {[
                ["Home", "/"],
                ["About Us", "/about"],
                ["Services", "/services"],
                ["Projects", "/projects"],
                ["Careers", "/careers"],
                ["Contact", "/contact"],
              ].map(([name, path]) => (

                <Link
                  key={name}
                  to={path}
                  className="
                    text-sm
                    text-slate-300
                    hover:text-orange-400
                    transition
                    duration-200
                  "
                >
                  {name}
                </Link>

              ))}

            </div>

          </div>

          {/* ================= SERVICES ================= */}

          <div>

            <h3 className="text-base font-bold text-white mb-5">
              Our Services
            </h3>

            <div className="flex flex-col gap-3">

              <Link
                to="/services"
                className="text-sm text-slate-300 hover:text-orange-400 transition"
              >
                Residential Construction
              </Link>

              <Link
                to="/services"
                className="text-sm text-slate-300 hover:text-orange-400 transition"
              >
                Commercial Construction
              </Link>

              <Link
                to="/services"
                className="text-sm text-slate-300 hover:text-orange-400 transition"
              >
                Construction Consultancy
              </Link>

              <Link
                to="/services"
                className="text-sm text-slate-300 hover:text-orange-400 transition"
              >
                Labour Supply
              </Link>

              <Link
                to="/services"
                className="text-sm text-slate-300 hover:text-orange-400 transition"
              >
                Renovation & Remodeling
              </Link>

            </div>

          </div>

          {/* ================= CONTACT ================= */}

          <div>

            <h3 className="text-base font-bold text-white mb-5">
              Contact Us
            </h3>

            <div className="space-y-5">

              {/* Location */}

              <div className="flex gap-3">

                <FiMapPin
                  size={19}
                  className="shrink-0 text-orange-400 mt-0.5"
                />

                <p className="text-sm text-slate-300 leading-6">
                  {COMPANY_CONTACT.address}
                </p>

              </div>

              {/* Phone */}

              <a
                href={COMPANY_CONTACT.phoneHref}
                className="flex gap-3 group"
              >

                <FiPhone
                  size={19}
                  className="shrink-0 text-orange-400"
                />

                <span className="text-sm text-slate-300 group-hover:text-orange-400 transition">
                  {COMPANY_CONTACT.phone}
                </span>

              </a>

              {/* Email */}

              <a
                href={`mailto:${COMPANY_CONTACT.email}`}
                className="flex gap-3 group"
              >

                <FiMail
                  size={19}
                  className="shrink-0 text-orange-400"
                />

                <span className="text-sm text-slate-300 group-hover:text-orange-400 transition break-all">
                  {COMPANY_CONTACT.email}
                </span>

              </a>

            </div>

          </div>

        </div>

        {/* ================= BOTTOM FOOTER ================= */}

        <div className="border-t border-white/10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-xs sm:text-sm text-slate-400 text-center md:text-left">
            © {currentYear} Laxmi Construction. All rights reserved.
          </p>

          <div className="flex items-center gap-5 sm:gap-7">

            <a
              href="#top"
              className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:bg-orange-500 hover:text-white transition"
              aria-label="Back to top"
            >
              <FiArrowUp size={15} />
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;