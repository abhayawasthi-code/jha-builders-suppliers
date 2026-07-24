import { useEffect, useState } from "react";
import {
  Mail,
  Users,
  Truck,
  Package,
  Building2,
  HardHat,
  RefreshCw,
  IndianRupee,
  Star,
  BarChart3,
} from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

const NAVY = "#010D14";
const GOLD = "#FFB703";

const money = (n) => `₹${Math.round(Number(n) || 0).toLocaleString("en-IN")}`;

const stamp = (v) =>
  v
    ? new Date(v).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

function StatCard({ icon: Icon, value, label, bar, iconBg, iconColor }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-black/5" style={{ borderLeft: `5px solid ${bar}` }}>
      <span className="grid h-[40px] w-[40px] flex-shrink-0 place-items-center rounded-full" style={{ backgroundColor: iconBg }}>
        <Icon style={{ width: "1.05rem", height: "1.05rem", color: iconColor }} />
      </span>
      <div className="min-w-0">
        <p className="truncate font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "22px", lineHeight: 1 }}>{value}</p>
        <p style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "12px" }}>{label}</p>
      </div>
    </div>
  );
}

function Panel({ icon: Icon, title, children }) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-black/5 sm:p-6">
      <h2 className="mb-4 flex items-center gap-2 font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "16px" }}>
        <Icon style={{ width: "1rem", height: "1rem", color: GOLD }} />
        {title}
      </h2>
      {children}
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-3 border-t border-black/5 py-2 first:border-t-0">
      <span style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "13px" }}>{label}</span>
      <span className="font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "13px" }}>{value}</span>
    </div>
  );
}

// Horizontal bars for the groupBy lists the backend returns as [{ label, count }]
function Breakdown({ rows }) {
  if (!rows || rows.length === 0) {
    return (
      <p className="py-4 text-center" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "13px" }}>
        Nothing to show yet.
      </p>
    );
  }

  const max = Math.max(...rows.map((r) => r.count), 1);

  return (
    <div className="flex flex-col gap-3">
      {rows.map((r) => (
        <div key={r.label}>
          <div className="mb-1 flex items-center justify-between gap-2">
            <span className="truncate" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "12px" }}>{r.label}</span>
            <span className="font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "12px" }}>{r.count}</span>
          </div>
          <div className="h-[6px] w-full overflow-hidden rounded-full" style={{ backgroundColor: "#EFF3FA" }}>
            <div className="h-full rounded-full transition-all duration-500" style={{ width: `${(r.count / max) * 100}%`, backgroundColor: GOLD }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AdminReports() {
  const [dashboard, setDashboard] = useState(null);
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const [dash, sum] = await Promise.all([
        api.get("/reports/dashboard"),
        api.get("/reports/summary"),
      ]);
      setDashboard(dash.data);
      setSummary(sum.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Could not load the reports");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) {
    return (
      <AdminLayout title="Reports">
        <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>
      </AdminLayout>
    );
  }

  if (error || !summary) {
    return (
      <AdminLayout title="Reports">
        <div className="rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error || "No report data"}</div>
      </AdminLayout>
    );
  }

  const s = summary;

  return (
    <AdminLayout title="Reports">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "14px" }}>
          Generated {stamp(s.generatedAt)}
        </p>
        <button type="button" onClick={load} className="flex items-center gap-2 rounded-lg font-bold transition-colors hover:bg-[#E8EAEE]" style={{ backgroundColor: "#FFFFFF", color: NAVY, fontFamily: "Roboto", fontSize: "13px", padding: "10px 18px" }}>
          <RefreshCw style={{ width: "0.85rem", height: "0.85rem" }} />
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        <StatCard icon={Mail} value={s.enquiries.total} label="Total Enquiries" bar="#FFB703" iconBg="#FEF3C7" iconColor="#F59E0B" />
        <StatCard icon={Users} value={s.workers.total} label="Workers" bar="#3B82F6" iconBg="#DBEAFE" iconColor="#3B82F6" />
        <StatCard icon={Truck} value={s.machines.totalUnits} label="Machine Units" bar="#16A34A" iconBg="#DCFCE7" iconColor="#16A34A" />
        <StatCard icon={Package} value={s.materials.totalMaterials} label="Materials" bar="#A855F7" iconBg="#F3E8FF" iconColor="#A855F7" />
        <StatCard icon={Building2} value={s.suppliers.total} label="Suppliers" bar="#0F766E" iconBg="#CCFBF1" iconColor="#0F766E" />
        <StatCard icon={HardHat} value={s.website.projects} label="Website Projects" bar="#EF4444" iconBg="#FEE2E2" iconColor="#EF4444" />
      </div>

      {/* ENQUIRIES */}
      <p className="mb-3 mt-8 font-bold uppercase" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "11px", letterSpacing: "1px" }}>
        Enquiries
      </p>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Panel icon={Mail} title="Enquiry Report">
          <Row label="Total received" value={s.enquiries.total} />
          <Row label="Unread" value={s.enquiries.unread} />
          <Row label="Office Side" value={s.enquiries.officeSide} />
          <Row label="Plant Side" value={s.enquiries.plantSide} />
          <Row label="Last 7 days" value={s.enquiries.thisWeek} />
          <Row label="Last 30 days" value={s.enquiries.thisMonth} />
          {dashboard && <Row label="Today" value={dashboard.enquiries.today} />}
        </Panel>

        <Panel icon={Users} title="Workforce Report">
          <Row label="Total workers" value={s.workers.total} />
          <Row label="Active" value={s.workers.active} />
          <Row label="Inactive" value={s.workers.inactive} />
          <Row label="Daily wage bill" value={money(s.workers.dailyWageBill)} />
          <Row label="Managers" value={s.managers.total} />
          <Row label="Active managers" value={s.managers.active} />
        </Panel>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Panel icon={BarChart3} title="Workers by Role">
          <Breakdown rows={s.workers.byRole} />
        </Panel>

        <Panel icon={BarChart3} title="Workers by Salary Type">
          <Breakdown rows={s.workers.bySalaryType} />
        </Panel>
      </div>

      {/* ASSETS */}
      <p className="mb-3 mt-8 font-bold uppercase" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "11px", letterSpacing: "1px" }}>
        Machines, Materials &amp; Suppliers
      </p>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Panel icon={Truck} title="Machine Report">
          <Row label="Machine entries" value={s.machines.totalMachines} />
          <Row label="Total units" value={s.machines.totalUnits} />
          <Row label="Available" value={s.machines.available} />
          <Row label="In use" value={s.machines.inUse} />
          <Row label="Maintenance" value={s.machines.maintenance} />
          <Row label="Owned / Rented" value={`${s.machines.owned} / ${s.machines.rented}`} />
          <Row label="Daily running cost" value={money(s.machines.dailyCost)} />
        </Panel>

        <Panel icon={Package} title="Material Report">
          <Row label="Materials" value={s.materials.totalMaterials} />
          <Row label="Low stock" value={s.materials.lowStock} />
          <Row label="Out of stock" value={s.materials.outOfStock} />
          <Row label="Stock value" value={money(s.materials.stockValue)} />
        </Panel>

        <Panel icon={Building2} title="Supplier Report">
          <Row label="Suppliers" value={s.suppliers.total} />
          <Row label="Rated 4 star and above" value={s.suppliers.topRated} />
          <Row label="Local suppliers" value={s.suppliers.local} />
          <Row label="Pending orders" value={s.suppliers.pendingOrders} />
        </Panel>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Panel icon={BarChart3} title="Machines by Category">
          <Breakdown rows={s.machines.byCategory} />
        </Panel>

        <Panel icon={BarChart3} title="Materials by Category">
          <Breakdown rows={s.materials.byCategory} />
        </Panel>

        <Panel icon={Star} title="Suppliers by Rating">
          <Breakdown rows={s.suppliers.byRating} />
        </Panel>
      </div>

      {/* WEBSITE */}
      <p className="mb-3 mt-8 font-bold uppercase" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "11px", letterSpacing: "1px" }}>
        Website Content
      </p>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Panel icon={HardHat} title="Content Report">
          <Row label="Projects listed" value={s.website.projects} />
          <Row label="Completed projects" value={s.website.completedProjects} />
          <Row label="Ongoing projects" value={s.website.ongoingProjects} />
          <Row label="Services" value={s.website.services} />
          <Row label="Active services" value={s.website.activeServices} />
          <Row label="Team members" value={s.website.teamMembers} />
          <Row label="Active team members" value={s.website.activeTeam} />
        </Panel>

        <Panel icon={BarChart3} title="Team by Designation">
          <Breakdown rows={s.website.teamByDesignation} />
        </Panel>
      </div>

      {dashboard && (
        <>
          <p className="mb-3 mt-8 font-bold uppercase" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "11px", letterSpacing: "1px" }}>
            Today at a Glance
          </p>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
            <StatCard icon={Users} value={dashboard.attendance.present} label="Present Today" bar="#16A34A" iconBg="#DCFCE7" iconColor="#16A34A" />
            <StatCard icon={Users} value={dashboard.attendance.absent} label="Absent Today" bar="#DC2626" iconBg="#FEE2E2" iconColor="#DC2626" />
            <StatCard icon={Users} value={dashboard.attendance.notMarked} label="Not Marked" bar="#8A94A6" iconBg="#EFF3FA" iconColor="#5A6472" />
            <StatCard icon={IndianRupee} value={`${dashboard.attendance.overtimeHours} h`} label="Overtime Today" bar="#6366F1" iconBg="#E0E7FF" iconColor="#6366F1" />
            <StatCard icon={HardHat} value={dashboard.projects.inProgress} label="Projects Running" bar="#F59E0B" iconBg="#FEF3C7" iconColor="#F59E0B" />
            <StatCard icon={HardHat} value={dashboard.projects.overdue} label="Projects Overdue" bar="#EF4444" iconBg="#FEE2E2" iconColor="#EF4444" />
          </div>
        </>
      )}
    </AdminLayout>
  );
}
