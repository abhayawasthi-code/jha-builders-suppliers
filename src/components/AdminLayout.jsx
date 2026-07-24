import { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Mail,
  Users,
  IdCard,
  HardHat,
  Wrench,
  Truck,
  Package,
  Store,
  UserCog,
  Briefcase,
  ChartColumn,
  Hash,
  Building2,
  CalendarCheck,
  Wallet,
  FileText,
  Clock,
  Settings,
  Layers,
  ClipboardList,
  CalendarRange,
  FolderOpen,
  Globe,
  ChevronDown,
  Menu,
  X,
  LogOut,
} from "lucide-react";

const NAVY = "#010D14";
const GOLD = "#FFB703";

// An entry with `children` renders as a dropdown group
const links = [
  { label: "Dashboard", path: "/admin", icon: LayoutDashboard, end: true },
  { label: "Team", path: "/admin/team", icon: Users },

  { label: "Manager", path: "/admin/managers", icon: Briefcase },
  {
    label: "Worker",
    icon: UserCog,
    children: [
      { label: "Add Worker", path: "/admin/workers", icon: UserCog },
      { label: "Attendance", path: "/admin/attendance", icon: CalendarCheck },
      { label: "Overtime", path: "/admin/overtime", icon: Clock },
      { label: "Salary", path: "/admin/salary", icon: Wallet },
    ],
  },
  { label: "Enquiries", path: "/admin/contacts", icon: Mail },

  {
    label: "Project Management",
    icon: HardHat,
    children: [
      { label: "Projects", path: "/admin/manage-projects", icon: HardHat },
      { label: "Project Stages", path: "/admin/project-stages", icon: Layers },
      { label: "Daily Progress", path: "/admin/daily-progress", icon: ClipboardList },
      { label: "Project Timeline", path: "/admin/project-timeline", icon: CalendarRange },
      { label: "Project Documents", path: "/admin/project-documents", icon: FolderOpen },
    ],
  },

  // What visitors see on the public website
  {
    label: "Manage Website",
    icon: Globe,
    children: [
      { label: "Project", path: "/admin/projects", icon: HardHat },
      { label: "Service", path: "/admin/services", icon: Wrench },
      { label: "Client", path: "/admin/clients", icon: Building2 },
      { label: "Counter", path: "/admin/counters", icon: Hash },
    ],
  },

  { label: "Machines", path: "/admin/machines", icon: Truck },
  { label: "Materials", path: "/admin/materials", icon: Package },
  { label: "Suppliers", path: "/admin/suppliers", icon: Store },
  { label: "Documents", path: "/admin/documents", icon: FileText },
  { label: "Designation Master", path: "/admin/designations", icon: IdCard },
  { label: "Reports", path: "/admin/reports", icon: ChartColumn },
  { label: "Settings", path: "/admin/settings", icon: Settings },
];

export default function AdminLayout({ title, children }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Keep a group open when one of its pages is the current one
  const [openGroups, setOpenGroups] = useState(() =>
    links
      .filter((l) => l.children?.some((c) => pathname.startsWith(c.path)))
      .map((l) => l.label)
  );

  const toggleGroup = (label) =>
    setOpenGroups((groups) =>
      groups.includes(label) ? groups.filter((g) => g !== label) : [...groups, label]
    );

  const logout = () => {
    if (!window.confirm("Log out of the admin panel?")) return;

    localStorage.removeItem("adminToken");
    setOpen(false); // shut the mobile drawer on the way out
    navigate("/admin/login", { replace: true });
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-2.5 rounded-lg px-3 py-2.5 transition-colors duration-200 ${
      isActive
        ? "bg-[#FFB703] font-bold text-[#010D14]"
        : "text-white/80 hover:bg-white/10 hover:text-white"
    }`;

  const sidebar = (
    <div className="flex h-full flex-col" style={{ backgroundColor: NAVY }}>
      {/* Logo — stays put while the nav scrolls */}
      <div className="flex flex-shrink-0 items-center gap-3 border-b border-white/10 px-6 py-5">
        <img
          src="/logo/logo-header.png"
          alt="Jha Builders & Suppliers"
          className="h-[58px] w-auto object-contain"
        />
        <div>
          <p className="font-bold leading-tight text-white" style={{ fontFamily: "Roboto", fontSize: "15px" }}>
            JHA Admin
          </p>
          <p style={{ color: GOLD, fontFamily: "Roboto", fontSize: "12px" }}>Control Panel</p>
        </div>
      </div>

      {/* Nav — min-h-0 lets this actually scroll inside the flex column */}
      <nav className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto p-4 [scrollbar-color:#FFB70366_transparent] [scrollbar-width:thin]">
        {links.map((link) => {
          const { label, path, icon: Icon, end, children } = link;

          // Dropdown group
          if (children) {
            const isOpen = openGroups.includes(label);
            const hasActiveChild = children.some((c) => pathname === c.path);

            return (
              <div key={label}>
                <button
                  type="button"
                  onClick={() => toggleGroup(label)}
                  aria-expanded={isOpen}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 transition-colors duration-200 ${
                    hasActiveChild && !isOpen
                      ? "bg-white/10 font-bold text-white"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                  style={{ fontFamily: "Roboto", fontSize: "13.5px" }}
                >
                  <Icon className="flex-shrink-0" style={{ width: "1rem", height: "1rem" }} />
                  <span className="truncate">{label}</span>
                  <ChevronDown
                    className={`ml-auto flex-shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    style={{ width: "0.85rem", height: "0.85rem" }}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-[400px]" : "max-h-0"
                  }`}
                >
                  <div className="mt-1 flex flex-col gap-1 border-l border-white/10 pl-2.5">
                    {children.map((child) => (
                      <NavLink
                        key={child.path}
                        to={child.path}
                        onClick={() => setOpen(false)}
                        className={linkClass}
                        style={{ fontFamily: "Roboto", fontSize: "12.5px" }}
                      >
                        <child.icon className="flex-shrink-0" style={{ width: "0.9rem", height: "0.9rem" }} />
                        <span className="truncate">{child.label}</span>
                      </NavLink>
                    ))}
                  </div>
                </div>
              </div>
            );
          }

          return (
            <NavLink
              key={path}
              to={path}
              end={end}
              onClick={() => setOpen(false)}
              className={linkClass}
              style={{ fontFamily: "Roboto", fontSize: "13.5px" }}
            >
              <Icon className="flex-shrink-0" style={{ width: "1rem", height: "1rem" }} />
              <span className="truncate">{label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Logout — pinned to the bottom */}
      <div className="flex-shrink-0 border-t border-white/10 p-4">
        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center justify-center gap-2 rounded-lg py-3 font-bold text-white transition-colors hover:bg-red-700"
          style={{ backgroundColor: "#C0392B", fontFamily: "Roboto", fontSize: "14px" }}
        >
          <LogOut style={{ width: "1rem", height: "1rem" }} />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#EFF3FA" }}>
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[260px] lg:block">
        {sidebar}
      </aside>

      {/* Mobile drawer */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[260px] transition-transform duration-300 lg:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {sidebar}
      </aside>

      {/* Main */}
      <div className="lg:pl-[260px]">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex items-center justify-between bg-white px-5 py-4 shadow-sm sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              className="grid h-10 w-10 place-items-center rounded-lg text-[#010D14] hover:bg-[#EFF3FA] lg:hidden"
            >
              {open ? (
                <X style={{ width: "1.25rem", height: "1.25rem" }} />
              ) : (
                <Menu style={{ width: "1.25rem", height: "1.25rem" }} />
              )}
            </button>

            <h1
              className="font-bold"
              style={{ color: NAVY, fontFamily: '"Playfair Display", serif', fontSize: "clamp(20px, 3vw, 28px)" }}
            >
              {title}
            </h1>
          </div>

          <span
            className="hidden rounded-full px-4 py-2 font-bold sm:block"
            style={{ backgroundColor: "#EFF3FA", color: NAVY, fontFamily: "Roboto", fontSize: "13px" }}
          >
            Administrator
          </span>
        </header>

        <main className="p-5 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
