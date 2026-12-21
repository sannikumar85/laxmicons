import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { COMPANY_CONTACT } from "../../utils/constants";
import logo from "../../assets/logos/logo1-optimized.png";
import {
  FiArrowRight,
  FiChevronDown,
  FiLogOut,
  FiMenu,
  FiPhone,
  FiSettings,
  FiUser,
  FiX,
} from "react-icons/fi";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Projects", path: "/projects" },
  { name: "Careers", path: "/careers" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const dashboardPath = user?.role === "admin" ? "/admin" : "/dashboard";

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [mobileOpen]);

  const closeMenus = () => {
    setMobileOpen(false);
    setProfileOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label="Main navigation"
        className={`mx-auto max-w-7xl rounded-2xl border border-white/60 bg-[#F5F3EF]/95 shadow-[0_12px_40px_rgba(11,31,51,0.12)] backdrop-blur-xl transition-all duration-300 ${
          scrolled ? "shadow-[0_10px_32px_rgba(11,31,51,0.18)]" : ""
        }`}
      >
        <div
          className={`flex items-center justify-between gap-4 px-4 transition-[min-height,padding] duration-300 sm:px-6 ${
            scrolled ? "min-h-16 py-2" : "min-h-[76px] py-3"
          }`}
        >
          <Link
            to="/"
            onClick={closeMenus}
            className="flex shrink-0 items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47721]"
            aria-label="Laxmi Construction home"
          >
            <img
              src={logo}
              alt="Laxmi Construction"
              className="site-nav-logo block shrink-0"
              fetchPriority="high"
            />
          </Link>

          <div className="hidden items-center gap-5 xl:flex 2xl:gap-7">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `relative whitespace-nowrap py-2 text-[13px] font-semibold transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-[#F47721] after:transition-transform hover:text-[#E65F0D] hover:after:scale-x-100 ${
                    isActive
                      ? "text-[#E65F0D] after:scale-x-100"
                      : "text-[#35485A]"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          <div className="hidden shrink-0 items-center gap-3 xl:flex">
            <a
              href={COMPANY_CONTACT.phoneHref}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-2 py-2 text-sm font-semibold text-[#35485A] transition-colors hover:text-[#E65F0D]"
            >
              <FiPhone aria-hidden="true" size={16} />
              <span>Call Us</span>
            </a>

            {isAuthenticated ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileOpen((open) => !open)}
                  aria-expanded={profileOpen}
                  aria-haspopup="menu"
                  className="flex max-w-48 items-center gap-2 rounded-xl border border-[#D8DEE4] bg-white/70 py-1.5 pl-2 pr-3 text-sm font-semibold text-[#183B56] transition-colors hover:border-[#F47721]/50"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#102A43] text-xs font-bold text-white">
                    {user?.name?.charAt(0).toUpperCase() || "U"}
                  </span>
                  <span className="max-w-24 truncate">{user?.name || "Account"}</span>
                  <FiChevronDown
                    aria-hidden="true"
                    size={15}
                    className={`shrink-0 transition-transform ${profileOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {profileOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 top-full mt-2 w-52 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-xl"
                  >
                    <Link
                      to={dashboardPath}
                      role="menuitem"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-slate-700 transition-colors hover:bg-slate-50"
                    >
                      <FiUser aria-hidden="true" size={16} />
                      Dashboard
                    </Link>
                    <Link
                      to={user?.role === "admin" ? "/admin/settings" : "/dashboard/profile"}
                      role="menuitem"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-slate-700 transition-colors hover:bg-slate-50"
                    >
                      <FiSettings aria-hidden="true" size={16} />
                      {user?.role === "admin" ? "Settings" : "My profile"}
                    </Link>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        logout();
                        setProfileOpen(false);
                      }}
                      className="flex w-full items-center gap-3 border-t border-slate-100 px-4 py-3 text-left text-sm text-red-600 transition-colors hover:bg-red-50"
                    >
                      <FiLogOut aria-hidden="true" size={16} />
                      Log out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="whitespace-nowrap rounded-lg px-2 py-2 text-sm font-semibold text-[#35485A] transition-colors hover:text-[#E65F0D]"
                >
                  Log in
                </Link>
                <Link
                  to="/contact"
                  className="group inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-xl bg-[#F47721] px-4 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#E65F0D] hover:shadow-md"
                >
                  Get a Quote
                  <FiArrowRight
                    aria-hidden="true"
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D8DEE4] bg-white text-[#102A43] transition-colors hover:border-[#F47721] hover:text-[#E65F0D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47721] xl:hidden"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? (
              <FiX aria-hidden="true" size={21} />
            ) : (
              <FiMenu aria-hidden="true" size={21} />
            )}
          </button>
        </div>

        {mobileOpen && (
          <div
            id="mobile-navigation"
            className="border-t border-slate-200/80 px-4 pb-4 pt-3 sm:px-6 xl:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  onClick={closeMenus}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-orange-50 text-[#E65F0D]"
                        : "text-[#35485A] hover:bg-white"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-200/80 pt-3">
              {isAuthenticated ? (
                <>
                  <Link
                    to={dashboardPath}
                    onClick={closeMenus}
                    className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#102A43] px-3 text-sm font-semibold text-white"
                  >
                    Dashboard
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      closeMenus();
                    }}
                    className="min-h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-[#35485A]"
                  >
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={closeMenus}
                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-[#35485A]"
                  >
                    Log in
                  </Link>
                  <Link
                    to="/register"
                    onClick={closeMenus}
                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#F47721] bg-white px-3 text-sm font-semibold text-[#E65F0D]"
                  >
                    Register
                  </Link>
                </>
              )}
              <a
                href={COMPANY_CONTACT.phoneHref}
                onClick={closeMenus}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-[#35485A]"
              >
                <FiPhone aria-hidden="true" size={16} />
                Call Us
              </a>
              <Link
                to="/contact"
                onClick={closeMenus}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#F47721] px-3 text-sm font-semibold text-white transition-colors hover:bg-[#E65F0D]"
              >
                Get a Quote
                <FiArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
