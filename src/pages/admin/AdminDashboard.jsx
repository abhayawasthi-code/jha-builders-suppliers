import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Users,
  CircleCheck,
  CircleX,
  CircleAlert,
  Clock,
  Truck,
  Package,
  HardHat,
  FileText,
  TriangleAlert,
  User,
  RefreshCw,
  ArrowRight,
  ClipboardList,
} from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

const NAVY = "#010D14";
const GOLD = "#FFB703";

const time = (v) =>
  new Date(v).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

const prettyDate = (d) =>
  d ? new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { day: "2-digit", month: "short", timeZone: "UTC" }) : "";

const longDate = (d) =>
  d
    ? new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      })
    : "";

function Stat({ icon: Icon, value, label, accent, to }) {
  const inner = (
    <div className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md">
      <span className="grid h-[42px] w-[42px] flex-shrink-0 place-items-center rounded-full" style={{ backgroundColor: `${accent}22` }}>
        <Icon style={{ width: "1.1rem", height: "1.1rem", color: accent }} />
      </span>
      <div className="min-w-0">
        <p className="truncate font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "22px", lineHeight: 1.2 }}>
          {value}
        </p>
        <p className="truncate" style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "12px" }}>
          {label}
        </p>
      </div>
    </div>
  );

  return to ? <Link to={to}>{inner}</Link> : inner;
}

function Panel({ icon: Icon, title, to, linkLabel = "View all", children }) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-black/5 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "16px" }}>
          <Icon style={{ width: "1rem", height: "1rem", color: GOLD }} />
          {title}
        </h2>
        {to && (
          <Link to={to} className="flex items-center gap-1 font-bold transition-colors hover:text-[#010D14]" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>
            {linkLabel}
            <ArrowRight style={{ width: "0.75rem", height: "0.75rem" }} />
          </Link>
        )}
      </div>
      {children}
    </div>
  );
}

function Empty({ children }) {
  return (
    <p className="py-4 text-center" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "13px" }}>
      {children}
    </p>
  );
}

export default function AdminDashboard() {
  const [d, setD] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/reports/dashboard");
      setD(data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Could not load the dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) {
    return (
      <AdminLayout title="Dashboard">
        <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>
      </AdminLayout>
    );
  }

  if (error || !d) {
    return (
      <AdminLayout title="Dashboard">
        <div className="rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>
      </AdminLayout>
    );
  }

  const a = d.attendance;
  const markedPct = a.totalWorkers ? Math.round(((a.totalWorkers - a.notMarked) / a.totalWorkers) * 100) : 0;

  return (
    <AdminLayout title="Dashboard">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "15px" }}>{longDate(d.today)}</p>
        <button type="button" onClick={load} className="flex items-center gap-2 rounded-lg font-bold transition-colors hover:bg-[#E8EAEE]" style={{ backgroundColor: "#FFFFFF", color: NAVY, fontFamily: "Roboto", fontSize: "13px", padding: "10px 18px" }}>
          <RefreshCw style={{ width: "0.85rem", height: "0.85rem" }} />
          Refresh
        </button>
      </div>

      {/* TODAY */}
      <p className="mb-3 font-bold uppercase" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "11px", letterSpacing: "1px" }}>
        Today
      </p>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        <Stat icon={Mail} value={d.enquiries.today} label="Enquiries Today" accent="#FFB703" to="/admin/contacts" />
        <Stat icon={Users} value={a.totalWorkers} label="Total Workers" accent="#3B82F6" to="/admin/workers" />
        <Stat icon={CircleCheck} value={a.present} label="Present" accent="#16A34A" to="/admin/attendance" />
        <Stat icon={CircleX} value={a.absent} label="Absent" accent="#DC2626" to="/admin/attendance" />
        <Stat icon={CircleAlert} value={a.notMarked} label="Not Marked" accent="#8A94A6" to="/admin/attendance" />
        <Stat icon={Clock} value={`${a.overtimeHours} h`} label="Overtime Today" accent="#6366F1" to="/admin/overtime" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Panel icon={Mail} title={`Today's Enquiries (${d.enquiries.today})`} to="/admin/contacts">
          <div className="mb-4 grid grid-cols-3 gap-3">
            {[
              { label: "Office Side", value: d.enquiries.todayOffice, bg: "#BCD6EF" },
              { label: "Plant Side", value: d.enquiries.todayPlant, bg: "#C7F0DB" },
              { label: "Unread (all)", value: d.enquiries.unread, bg: "#FFE3A3" },
            ].map((s) => (
              <div key={s.label} className="rounded-lg p-3 text-center" style={{ backgroundColor: s.bg }}>
                <p className="font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "18px" }}>{s.value}</p>
                <p style={{ color: NAVY, fontFamily: "Roboto", fontSize: "11px" }}>{s.label}</p>
              </div>
            ))}
          </div>

          {d.enquiries.list.length === 0 ? (
            <Empty>No enquiries today yet.</Empty>
          ) : (
            <div className="flex flex-col gap-2">
              {d.enquiries.list.map((c) => (
                <div key={c._id} className="rounded-lg p-3" style={{ backgroundColor: "#EFF3FA" }}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "13px" }}>{c.name}</span>
                    <span className="rounded-full px-2 py-[2px] font-bold" style={{ backgroundColor: c.source === "Plant Side" ? "#C7F0DB" : "#BCD6EF", color: NAVY, fontSize: "9px" }}>{c.source}</span>
                    {!c.isRead && (
                      <span className="rounded-full px-2 py-[2px] font-bold" style={{ backgroundColor: GOLD, color: NAVY, fontSize: "9px" }}>NEW</span>
                    )}
                    <span className="ml-auto" style={{ color: "#8A94A6", fontSize: "11px" }}>{time(c.createdAt)}</span>
                  </div>
                  <p className="mt-1 line-clamp-1" style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "12px" }}>{c.subject || c.note}</p>
                  {c.phone && (
                    <a href={`tel:${c.phone}`} style={{ color: "#4F46E5", fontFamily: "Roboto", fontSize: "11px" }}>{c.phone}</a>
                  )}
                </div>
              ))}
            </div>
          )}
        </Panel>

        <Panel icon={Users} title="Attendance Today" to="/admin/attendance" linkLabel="Mark attendance">
          {a.totalWorkers === 0 ? (
            <Empty>No active workers yet.</Empty>
          ) : (
            <>
              <div className="mb-4">
                <div className="mb-1 flex justify-between">
                  <span style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "12px" }}>
                    {a.totalWorkers - a.notMarked} of {a.totalWorkers} marked
                  </span>
                  <span className="font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "12px" }}>{markedPct}%</span>
                </div>
                <div className="h-[8px] w-full overflow-hidden rounded-full" style={{ backgroundColor: "#EFF3FA" }}>
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${markedPct}%`, backgroundColor: markedPct === 100 ? "#16A34A" : GOLD }} />
                </div>
              </div>

              <div className="mb-4 grid grid-cols-4 gap-2">
                {[
                  { label: "Present", value: a.present, bg: "#16A34A" },
                  { label: "Absent", value: a.absent, bg: "#DC2626" },
                  { label: "Half Day", value: a.halfDay, bg: "#F59E0B" },
                  { label: "Leave", value: a.leave, bg: "#6366F1" },
                ].map((s) => (
                  <div key={s.label} className="rounded-lg py-2 text-center text-white" style={{ backgroundColor: s.bg }}>
                    <p className="font-bold" style={{ fontFamily: "Roboto, sans-serif", fontSize: "17px" }}>{s.value}</p>
                    <p style={{ fontFamily: "Roboto", fontSize: "10px" }}>{s.label}</p>
                  </div>
                ))}
              </div>

              {a.absentList.length > 0 && (
                <div className="mb-3">
                  <p className="mb-2 font-bold" style={{ color: "#DC2626", fontFamily: "Roboto", fontSize: "12px" }}>Absent today</p>
                  <div className="flex flex-wrap gap-2">
                    {a.absentList.map((w) => (
                      <span key={w._id} className="flex items-center gap-2 rounded-full py-1 pl-1 pr-3" style={{ backgroundColor: "#FDECEC" }}>
                        {w.photo ? (
                          <img src={w.photo} alt={w.name} className="h-[22px] w-[22px] rounded-full object-cover" />
                        ) : (
                          <span className="grid h-[22px] w-[22px] place-items-center rounded-full" style={{ backgroundColor: "#fff" }}>
                            <User style={{ width: "0.65rem", height: "0.65rem", color: "#9AA3AF" }} />
                          </span>
                        )}
                        <span style={{ color: "#991B1B", fontFamily: "Roboto", fontSize: "12px" }}>{w.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {a.notMarked > 0 && (
                <div className="rounded-lg p-3" style={{ backgroundColor: "#FFFBEB" }}>
                  <p className="font-bold" style={{ color: "#B45309", fontFamily: "Roboto", fontSize: "12px" }}>
                    {a.notMarked} worker{a.notMarked > 1 ? "s" : ""} not marked yet
                  </p>
                  <p className="mt-1" style={{ color: "#92400E", fontFamily: "Roboto", fontSize: "11px" }}>
                    {a.notMarkedList.map((w) => w.name).join(", ")}
                    {a.notMarked > a.notMarkedList.length ? " …" : ""}
                  </p>
                </div>
              )}

              {a.notMarked === 0 && a.totalWorkers > 0 && (
                <p className="rounded-lg p-3 text-center font-bold" style={{ backgroundColor: "#F0FDF4", color: "#166534", fontFamily: "Roboto", fontSize: "12px" }}>
                  ✓ Everyone marked for today
                </p>
              )}
            </>
          )}
        </Panel>
      </div>

      {/* OPERATIONS */}
      <p className="mb-3 mt-8 font-bold uppercase" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "11px", letterSpacing: "1px" }}>
        Operations
      </p>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        <Stat icon={HardHat} value={d.projects.inProgress} label="Projects Running" accent="#F59E0B" to="/admin/manage-projects" />
        <Stat icon={TriangleAlert} value={d.projects.overdue} label="Projects Overdue" accent="#DC2626" to="/admin/project-timeline" />
        <Stat icon={Truck} value={d.machines.available} label="Machines Free" accent="#16A34A" to="/admin/machines" />
        <Stat icon={Package} value={d.materials.lowStock + d.materials.outOfStock} label="Stock Alerts" accent="#A855F7" to="/admin/materials" />
        <Stat icon={FileText} value={d.documents.expiringSoon + d.documents.expired} label="Doc Alerts" accent="#EF4444" to="/admin/documents" />
        <Stat icon={Users} value={d.workers.managers} label="Managers" accent="#0F766E" to="/admin/managers" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Panel icon={HardHat} title="Active Projects" to="/admin/manage-projects">
          {d.projects.active.length === 0 ? (
            <Empty>No projects running.</Empty>
          ) : (
            <div className="flex flex-col gap-3">
              {d.projects.active.map((p) => (
                <div key={p._id}>
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="truncate font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "13px" }}>{p.name}</span>
                    <span className="font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "12px" }}>{p.progress}%</span>
                  </div>
                  <div className="h-[6px] w-full overflow-hidden rounded-full" style={{ backgroundColor: "#EFF3FA" }}>
                    <div className="h-full rounded-full" style={{ width: `${p.progress}%`, backgroundColor: GOLD }} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {d.projects.overdueList.length > 0 && (
            <div className="mt-4 rounded-lg p-3" style={{ backgroundColor: "#FDECEC" }}>
              <p className="mb-1 font-bold" style={{ color: "#991B1B", fontFamily: "Roboto", fontSize: "12px" }}>Past their end date</p>
              {d.projects.overdueList.map((p) => (
                <p key={p._id} style={{ color: "#991B1B", fontFamily: "Roboto", fontSize: "11px" }}>
                  {p.name} — was due {prettyDate(p.endDate)}
                </p>
              ))}
            </div>
          )}
        </Panel>

        <Panel icon={Package} title="Stock Alerts" to="/admin/materials">
          {d.materials.alerts.length === 0 ? (
            <Empty>Everything is in stock.</Empty>
          ) : (
            <div className="flex flex-col gap-2">
              {d.materials.alerts.map((m) => (
                <div key={m._id} className="flex items-center justify-between gap-2 rounded-lg p-3" style={{ backgroundColor: m.outOfStock ? "#FDECEC" : "#FFFBEB" }}>
                  <span className="truncate font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "13px" }}>{m.name}</span>
                  <span className="flex-shrink-0 rounded-full px-2 py-[2px] font-bold" style={{ backgroundColor: m.outOfStock ? "#FEE2E2" : "#FEF3C7", color: m.outOfStock ? "#991B1B" : "#92400E", fontSize: "10px" }}>
                    {m.outOfStock ? "OUT OF STOCK" : `${m.quantity} ${m.unit} left`}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Panel>

        <Panel icon={ClipboardList} title="Latest Site Reports" to="/admin/daily-progress">
          {d.recentProgress.length === 0 ? (
            <Empty>No daily reports yet.</Empty>
          ) : (
            <div className="flex flex-col gap-2">
              {d.recentProgress.map((r) => (
                <div key={r._id} className="rounded-lg p-3" style={{ backgroundColor: r.hasIssues ? "#FDECEC" : "#EFF3FA" }}>
                  <div className="flex items-center gap-2">
                    <span className="rounded px-2 py-[1px] font-bold" style={{ backgroundColor: "#fff", color: NAVY, fontSize: "9px" }}>{r.projectCode}</span>
                    <span style={{ color: "#8A94A6", fontSize: "11px" }}>{prettyDate(r.date)}</span>
                    {r.workersCount > 0 && (
                      <span className="ml-auto" style={{ color: "#5A6472", fontSize: "11px" }}>{r.workersCount} workers</span>
                    )}
                  </div>
                  <p className="mt-1 line-clamp-2" style={{ color: "#333333", fontFamily: "Roboto", fontSize: "12px" }}>{r.workDone}</p>
                  {r.hasIssues && (
                    <p className="mt-1 font-bold" style={{ color: "#991B1B", fontSize: "10px" }}>⚠ Had issues</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </Panel>
      </div>

      <div className="mt-6">
        <Panel icon={Mail} title="Recent Enquiries" to="/admin/contacts">
          {d.enquiries.recent.length === 0 ? (
            <Empty>No enquiries yet. Submissions from the website contact forms appear here.</Empty>
          ) : (
            <div className="flex flex-col gap-2">
              {d.enquiries.recent.map((c) => (
                <div key={c._id} className="flex flex-wrap items-center gap-2 rounded-lg p-3" style={{ backgroundColor: "#EFF3FA" }}>
                  <span className="font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "13px" }}>{c.name}</span>
                  <span className="rounded-full px-2 py-[2px] font-bold" style={{ backgroundColor: c.source === "Plant Side" ? "#C7F0DB" : "#BCD6EF", color: NAVY, fontSize: "9px" }}>{c.source}</span>
                  {!c.isRead && (
                    <span className="rounded-full px-2 py-[2px] font-bold" style={{ backgroundColor: GOLD, color: NAVY, fontSize: "9px" }}>NEW</span>
                  )}
                  <span className="min-w-0 flex-1 truncate" style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "12px" }}>{c.subject || c.note}</span>
                  <span style={{ color: "#8A94A6", fontSize: "11px" }}>
                    {new Date(c.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Panel>
      </div>
    </AdminLayout>
  );
}
