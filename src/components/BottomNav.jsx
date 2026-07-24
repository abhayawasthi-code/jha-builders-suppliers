import { NavLink } from "react-router-dom";
import { Home, Info, Building2, Wrench, Mail } from "lucide-react";

// Mobile-only bottom bar. Replaces the footer below lg.
const items = [
  { label: "Home", path: "/home", icon: Home },
  { label: "About", path: "/about", icon: Info },
  { label: "Projects", path: "/projects", icon: Building2 },
  { label: "Services", path: "/services", icon: Wrench },
  { label: "Contact", path: "/contact", icon: Mail },
];

export default function BottomNav() {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-[90] lg:hidden"
      style={{
        background: "linear-gradient(180deg, #22336B 0%, #16224A 100%)",
        boxShadow: "0 -8px 30px rgba(0,0,0,0.35)",
        paddingBottom: "env(safe-area-inset-bottom)",
        borderTop: "1px solid rgba(255,183,3,0.35)",
      }}
      aria-label="Mobile navigation"
    >
      <div className="grid grid-cols-5 px-1 py-2">
        {items.map(({ label, path, icon: Icon }) => (
          <NavLink key={label} to={path} className="group relative block">
            {({ isActive }) => (
              <div
                className={`relative flex h-[62px] flex-col items-center justify-center gap-1.5 rounded-xl transition-all duration-300 group-active:scale-95 ${
                  isActive ? "bg-[#FFB703]" : "bg-transparent"
                }`}
              >
                <Icon
                  className="transition-transform duration-300"
                  style={{
                    width: "1.35rem",
                    height: "1.35rem",
                    color: isActive ? "#16224A" : "#FFFFFF",
                  }}
                  strokeWidth={isActive ? 2.6 : 2.1}
                />

                <span
                  className="font-bold"
                  style={{
                    fontFamily: "Roboto",
                    fontSize: "11px",
                    letterSpacing: "0.3px",
                    color: isActive ? "#16224A" : "#FFFFFF",
                  }}
                >
                  {label}
                </span>
              </div>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
