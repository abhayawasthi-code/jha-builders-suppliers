import { useLocation } from "react-router-dom";
import { Hammer } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";

const NAVY = "#010D14";
const GOLD = "#FFB703";

// Stands in for admin pages that are not built yet, so a sidebar link never
// dumps you back on the public site.
export default function AdminComingSoon() {
  const { pathname } = useLocation();

  // "/admin/daily-progress" -> "Daily Progress"
  const title = pathname
    .replace("/admin/", "")
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return (
    <AdminLayout title={title || "Admin"}>
      <div className="rounded-xl bg-white p-10 text-center shadow-sm ring-1 ring-black/5">
        <span
          className="mx-auto grid h-[56px] w-[56px] place-items-center rounded-full"
          style={{ backgroundColor: "#FFF7E0" }}
        >
          <Hammer style={{ width: "1.5rem", height: "1.5rem", color: GOLD }} />
        </span>

        <h2
          className="mt-5 font-bold"
          style={{ color: NAVY, fontFamily: '"Playfair Display", serif', fontSize: "24px" }}
        >
          {title} — coming next
        </h2>

        <p
          className="mx-auto mt-3 max-w-[420px]"
          style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "14px", lineHeight: "22px" }}
        >
          This page has not been built yet. The backend for it is already running — the screen is
          on the way.
        </p>
      </div>
    </AdminLayout>
  );
}
