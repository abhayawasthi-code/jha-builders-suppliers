import { useEffect, useMemo, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Phone, ChevronDown, Plus, Minus } from "lucide-react";
import api from "../api";

// The previous navbar is kept for reference in NavbarOld.jsx.bak

const PHONE = "+919547482059";
const PHONE_DISPLAY = "+91-9547482059";

const baseNavLinks = [
  { label: "Home", path: "/home" },
  { label: "About Us", path: "/about" },
  {
    label: "Projects",
    path: "/projects",
    children: [
      { label: "Completed Projects", path: "/projects" },
      { label: "Ongoing Projects", path: "/ongoing-projects" },
    ],
  },
  { label: "Services", path: "/services" },
  {
    label: "Plant & Equipment",
    path: "/plants",
    children: [
      { label: "Plants", path: "/plants" },
      { label: "Equipment", path: "/equipment" },
    ],
  },
  { label: "Clients", path: "/clients" },
  {
    label: "Contact Us",
    path: "/contact",
    children: [
      { label: "Office Side", path: "/contact" },
      { label: "Plant Side", path: "/contact2" },
    ],
  },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showTeam, setShowTeam] = useState(false);
  const [teamRoles, setTeamRoles] = useState([]);
  const [openSub, setOpenSub] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Admin can switch the Team page on/off from the admin panel.
  useEffect(() => {
    api
      .get("/settings")
      .then(({ data }) => setShowTeam(data.settings?.showTeamInNavbar !== false))
      .catch(() => setShowTeam(false));
  }, []);

  // Once Team is on, list the roles that actually have a member so the
  // dropdown mirrors what the admin has added.
  useEffect(() => {
    if (!showTeam) return;

    let cancelled = false;
    api
      .get("/team/designations")
      .then(({ data }) => {
        if (!cancelled) setTeamRoles(data.designations || []);
      })
      .catch(() => {
        if (!cancelled) setTeamRoles([]);
      });

    return () => {
      cancelled = true;
    };
  }, [showTeam]);

  // Lock the page behind the mobile drawer
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Team sits just before Contact Us when it is switched on. It only becomes a
  // dropdown once there are roles to list — otherwise it stays a plain link.
  const navLinks = useMemo(() => {
    if (!showTeam) return baseNavLinks;

    const team = { label: "Team", path: "/team" };
    if (teamRoles.length > 0) {
      team.children = [
        { label: "All Team", path: "/team" },
        ...teamRoles.map((r) => ({
          label: r.designation,
          path: `/team?role=${r.slug}`,
        })),
      ];
    }

    const links = [...baseNavLinks];
    const at = links.findIndex((l) => l.path === "/contact");
    links.splice(at === -1 ? links.length : at, 0, team);
    return links;
  }, [showTeam, teamRoles]);

  const linkClass = ({ isActive }) =>
    `relative font-bold uppercase tracking-wide transition-colors duration-300 after:absolute after:-bottom-2 after:left-0 after:h-[3px] after:bg-[#FFB703] after:transition-all after:duration-300 hover:text-[#FFB703] ${
      isActive ? "text-[#FFB703] after:w-full" : "text-white after:w-0 hover:after:w-full"
    }`;

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-500 ${
          scrolled ? "shadow-xl" : ""
        }`}
        style={{
          background: scrolled
            ? "rgba(27, 42, 87, 0.97)"
            : "linear-gradient(180deg, #1B2A57 0%, #16224A 100%)",
          backdropFilter: scrolled ? "blur(10px)" : "none",
        }}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-500 sm:px-8 lg:px-10 ${
            scrolled ? "h-[100px]" : "h-[124px]"
          }`}
        >
          {/* Logo — trimmed lockup, sized so the wordmark stays readable */}
          <Link to="/home" className="flex shrink-0 items-center" onClick={() => setMobileOpen(false)}>
            <img
              src="/logo/logo-header.png"
              alt="Jha Builders & Suppliers"
              className={`w-auto object-contain transition-all duration-500 ${
                scrolled ? "h-[78px]" : "h-[98px]"
              }`}
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-7 lg:flex" style={{ fontFamily: "Roboto", fontSize: "14px" }}>
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label} className="group relative">
                  <NavLink to={link.path} className={linkClass}>
                    <span className="inline-flex items-center gap-1">
                      {link.label}
                      <ChevronDown
                        strokeWidth={3}
                        className="transition-transform duration-300 group-hover:rotate-180"
                        style={{ width: "0.8rem", height: "0.8rem" }}
                      />
                    </span>
                  </NavLink>

                  {/* Dropdown */}
                  <div className="invisible absolute left-0 top-full z-40 min-w-[210px] translate-y-2 pt-5 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <div
                      className="overflow-hidden rounded-lg shadow-2xl"
                      style={{ backgroundColor: "#FFFFFF" }}
                    >
                      {link.children.map((child) => (
                        <NavLink
                          key={child.label}
                          to={child.path}
                          className="block border-b border-black/5 font-bold transition-colors duration-200 last:border-0 hover:bg-[#EFF3FA] hover:text-[#FFB703]"
                          style={{
                            color: "#16224A",
                            fontFamily: "Roboto",
                            fontSize: "14px",
                            padding: "13px 20px",
                          }}
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <NavLink key={link.label} to={link.path} className={linkClass}>
                  {link.label}
                </NavLink>
              )
            )}
          </nav>

          {/* Desktop call button — dropped once Team joins the menu, otherwise
              eight items plus the number crowd the bar. The floating call
              button stays on every page, so nobody loses the number. */}
          {!showTeam && (
            <a
              href={`tel:${PHONE}`}
              className="hidden items-center gap-3 rounded-full font-bold transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transform-none lg:inline-flex"
              style={{
                backgroundColor: "#FFB703",
                color: "#16224A",
                fontFamily: "Roboto",
                fontSize: "14.5px",
                padding: "11px 22px",
              }}
            >
              <Phone style={{ width: "1rem", height: "1rem" }} strokeWidth={2.5} />
              {PHONE_DISPLAY}
            </a>
          )}

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="grid h-11 w-11 place-items-center rounded-lg text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB703] lg:hidden"
          >
            {mobileOpen ? (
              <X style={{ width: "1.6rem", height: "1.6rem" }} />
            ) : (
              <Menu style={{ width: "1.6rem", height: "1.6rem" }} />
            )}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-[60] bg-black/60 transition-opacity duration-300 lg:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed inset-y-0 right-0 z-[70] flex w-[300px] max-w-[85%] flex-col transition-transform duration-500 lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ background: "linear-gradient(180deg, #1B2A57 0%, #16224A 100%)" }}
      >
        <div className="flex items-center justify-between px-6 py-5">
          <img
            src="/logo/logo-header.png"
            alt="Jha Builders & Suppliers"
            className="h-[70px] w-auto object-contain"
          />
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="grid h-10 w-10 place-items-center rounded-lg text-white transition-colors hover:bg-white/10"
          >
            <X style={{ width: "1.4rem", height: "1.4rem" }} />
          </button>
        </div>

        <nav className="flex flex-1 flex-col overflow-y-auto px-6 pt-4">
          {navLinks.map((link) => {
            const isOpen = openSub === link.label;

            return (
              <div key={link.label} className="border-b border-white/10">
                <div className="flex items-center justify-between">
                  <NavLink
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex-1 py-4 font-bold uppercase tracking-wide transition-colors duration-300 ${
                        isActive ? "text-[#FFB703]" : "text-white hover:text-[#FFB703]"
                      }`
                    }
                    style={{ fontFamily: "Roboto", fontSize: "15px" }}
                  >
                    {link.label}
                  </NavLink>

                  {link.children && (
                    <button
                      type="button"
                      onClick={() => setOpenSub(isOpen ? null : link.label)}
                      aria-label={`Toggle ${link.label} submenu`}
                      className="grid h-9 w-9 place-items-center rounded-md text-[#FFB703] transition-colors hover:bg-white/10"
                    >
                      {isOpen ? (
                        <Minus style={{ width: "1rem", height: "1rem" }} strokeWidth={3} />
                      ) : (
                        <Plus style={{ width: "1rem", height: "1rem" }} strokeWidth={3} />
                      )}
                    </button>
                  )}
                </div>

                {link.children && (
                  <div
                    className={`grid transition-all duration-500 ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="flex flex-col pb-3 pl-4">
                        {link.children.map((child) => (
                          <NavLink
                            key={child.label}
                            to={child.path}
                            onClick={() => setMobileOpen(false)}
                            className={({ isActive }) =>
                              `py-2.5 font-semibold transition-colors duration-300 ${
                                isActive ? "text-[#FFB703]" : "text-white/75 hover:text-[#FFB703]"
                              }`
                            }
                            style={{ fontFamily: "Roboto", fontSize: "14px" }}
                          >
                            {child.label}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <a
            href={`tel:${PHONE}`}
            className="mt-8 inline-flex items-center justify-center gap-3 rounded-full font-bold transition-all duration-300 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            style={{
              backgroundColor: "#FFB703",
              color: "#16224A",
              fontFamily: "Roboto",
              fontSize: "15px",
              padding: "14px 20px",
            }}
          >
            <Phone style={{ width: "1rem", height: "1rem" }} strokeWidth={2.5} />
            {PHONE_DISPLAY}
          </a>
        </nav>
      </aside>

      {/* Floating call button - WhatsApp style, every page */}
      <a
        href={`tel:${PHONE}`}
        aria-label={`Call ${PHONE_DISPLAY}`}
        className={`group fixed bottom-[94px] right-5 z-[80] grid h-[54px] w-[54px] place-items-center rounded-full shadow-2xl transition-all duration-300 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16224A] motion-reduce:transform-none lg:bottom-6 lg:right-6 lg:h-[58px] lg:w-[58px] ${
          mobileOpen ? "pointer-events-none scale-0 opacity-0 lg:pointer-events-auto lg:scale-100 lg:opacity-100" : "scale-100 opacity-100"
        }`}
        style={{ backgroundColor: "#25D366", color: "#FFFFFF" }}
      >
        {/* Pulsing ring */}
        <span
          className="absolute inset-0 animate-ping rounded-full opacity-40"
          style={{ backgroundColor: "#25D366", animationDuration: "2s" }}
        />
        <Phone className="relative" style={{ width: "1.6rem", height: "1.6rem" }} strokeWidth={2.5} />

        {/* Label slides out on hover (desktop) */}
        <span
          className="pointer-events-none absolute right-[70px] hidden whitespace-nowrap rounded-full font-bold opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 lg:block"
          style={{
            backgroundColor: "#16224A",
            color: "#FFFFFF",
            fontFamily: "Roboto",
            fontSize: "14px",
            padding: "10px 18px",
          }}
        >
          {PHONE_DISPLAY}
        </span>
      </a>
    </>
  );
}


