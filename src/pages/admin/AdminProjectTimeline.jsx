import { useEffect, useMemo, useState } from "react";
import { CalendarRange, Building2, Layers, TriangleAlert } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

const NAVY = "#010D14";
const GOLD = "#FFB703";

const inputStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "14px" };

const prettyDate = (d) =>
  d ? new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }) : "—";

const dayNumber = (d) => (d ? Math.floor(Date.parse(`${d}T00:00:00Z`) / 86400000) : null);

const STATUS_COLOR = {
  Planning: { bg: "#EFF3FA", color: "#5A6472" },
  "In Progress": { bg: "#DBEAFE", color: "#1E40AF" },
  "On Hold": { bg: "#FEF3C7", color: "#92400E" },
  Completed: { bg: "#DCFCE7", color: "#166534" },
  Cancelled: { bg: "#FEE2E2", color: "#991B1B" },
};

const BAR_COLOR = {
  "Not Started": "#C9CFD8",
  "In Progress": "#3B82F6",
  Completed: "#16A34A",
  "On Hold": "#F59E0B",
};

function StatCard({ icon: Icon, value, label, bar, iconBg, iconColor }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-black/5" style={{ borderLeft: `5px solid ${bar}` }}>
      <span className="grid h-[40px] w-[40px] flex-shrink-0 place-items-center rounded-full" style={{ backgroundColor: iconBg }}>
        <Icon style={{ width: "1.05rem", height: "1.05rem", color: iconColor }} />
      </span>
      <div>
        <p className="font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "22px", lineHeight: 1 }}>{value}</p>
        <p style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "12px" }}>{label}</p>
      </div>
    </div>
  );
}

export default function AdminProjectTimeline() {
  const [timeline, setTimeline] = useState([]);
  const [today, setToday] = useState("");
  const [projects, setProjects] = useState([]);
  const [projectFilter, setProjectFilter] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const params = {};
      if (projectFilter) params.project = projectFilter;

      const { data } = await api.get("/managed-projects/timeline", { params });
      setTimeline(data.timeline);
      setToday(data.today);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load the timeline");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [projectFilter]);

  useEffect(() => {
    api.get("/managed-projects").then(({ data }) => setProjects(data.projects)).catch(() => {});
  }, []);

  const stageCount = timeline.reduce((t, r) => t + r.stages.length, 0);
  const overdue = timeline.filter((r) => r.overdue).length;

  // One shared date window so every project bar is on the same scale
  const scale = useMemo(() => {
    const dates = timeline
      .flatMap((r) => [r.startDate, r.endDate, ...r.stages.flatMap((s) => [s.startDate, s.endDate])])
      .filter(Boolean)
      .map(dayNumber);

    if (!dates.length) return null;

    const min = Math.min(...dates);
    const max = Math.max(...dates);
    return { min, span: Math.max(1, max - min) };
  }, [timeline]);

  const barGeometry = (startDate, endDate) => {
    if (!scale) return null;
    const a = dayNumber(startDate);
    const b = dayNumber(endDate);
    if (a === null && b === null) return null;

    const left = ((Math.min(a ?? b, b ?? a) - scale.min) / scale.span) * 100;
    const width = ((Math.abs((b ?? a) - (a ?? b)) || 1) / scale.span) * 100;
    return { left: `${left}%`, width: `${Math.max(1.5, width)}%` };
  };

  const todayLeft = scale && today ? `${((dayNumber(today) - scale.min) / scale.span) * 100}%` : null;

  return (
    <AdminLayout title="Project Timeline">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <StatCard icon={Building2} value={timeline.length} label="Projects On Timeline" bar="#3B82F6" iconBg="#DBEAFE" iconColor="#3B82F6" />
        <StatCard icon={Layers} value={stageCount} label="Total Stages" bar="#A855F7" iconBg="#F3E8FF" iconColor="#A855F7" />
        <StatCard icon={TriangleAlert} value={overdue} label="Overdue Projects" bar="#EF4444" iconBg="#FEE2E2" iconColor="#EF4444" />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <select value={projectFilter} onChange={(e) => setProjectFilter(e.target.value)} className="min-w-[240px] flex-1 rounded-lg border border-black/10 bg-white px-4 py-3 outline-none focus:border-[#FFB703]" style={inputStyle}>
          <option value="">All Projects</option>
          {projects.map((p) => (
            <option key={p._id} value={p._id}>{p.code ? `${p.code} · ` : ""}{p.name}</option>
          ))}
        </select>

        <div className="flex flex-wrap items-center gap-3">
          {Object.entries(BAR_COLOR).map(([label, colour]) => (
            <span key={label} className="flex items-center gap-2" style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "12px" }}>
              <span className="h-[10px] w-[18px] rounded-full" style={{ backgroundColor: colour }} />
              {label}
            </span>
          ))}
        </div>
      </div>

      {error && <div className="mt-5 rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>}

      <div className="mt-6">
        {loading && <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>}

        {!loading && timeline.length === 0 && (
          <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5">
            <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>
              Nothing to draw yet. Add projects with start and end dates to see the timeline.
            </p>
          </div>
        )}

        <div className="flex flex-col gap-5">
          {timeline.map((row) => {
            const sc = STATUS_COLOR[row.status] || STATUS_COLOR.Planning;
            const geo = barGeometry(row.startDate, row.endDate);

            return (
              <div key={row._id} className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-black/5">
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <CalendarRange style={{ width: "1rem", height: "1rem", color: GOLD }} />
                  <p className="font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "16px" }}>{row.name}</p>
                  <span style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>
                    {row.code} {row.client ? `· ${row.client}` : ""}
                  </span>
                  <span className="rounded-full px-3 py-[3px] font-bold" style={{ backgroundColor: sc.bg, color: sc.color, fontSize: "10px" }}>{row.status}</span>
                  {row.overdue && (
                    <span className="rounded-full px-3 py-[3px] font-bold" style={{ backgroundColor: "#FEE2E2", color: "#991B1B", fontSize: "10px" }}>Overdue</span>
                  )}
                  <span className="ml-auto font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "13px" }}>{row.progress}%</span>
                </div>

                <div className="mb-1 flex items-center gap-3">
                  <span className="w-[150px] flex-shrink-0 font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "12px" }}>Whole Project</span>

                  <div className="relative h-[16px] flex-1 overflow-hidden rounded-full" style={{ backgroundColor: "#EFF3FA" }}>
                    {geo && <div className="absolute top-0 h-full rounded-full" style={{ ...geo, backgroundColor: row.overdue ? "#EF4444" : GOLD }} />}
                    {todayLeft && <div className="absolute top-0 h-full w-[2px]" style={{ left: todayLeft, backgroundColor: NAVY }} />}
                  </div>

                  <span className="w-[190px] flex-shrink-0 text-right" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "11px" }}>
                    {prettyDate(row.startDate)} → {prettyDate(row.endDate)}
                  </span>
                </div>

                {row.stages.map((s) => {
                  const sgeo = barGeometry(s.startDate, s.endDate);

                  return (
                    <div key={s._id} className="mt-1 flex items-center gap-3">
                      <span className="w-[150px] flex-shrink-0 truncate" style={{ color: "#333333", fontFamily: "Roboto", fontSize: "12px" }}>{s.name}</span>

                      <div className="relative h-[12px] flex-1 overflow-hidden rounded-full" style={{ backgroundColor: "#EFF3FA" }}>
                        {sgeo ? (
                          <div className="absolute top-0 h-full rounded-full" style={{ ...sgeo, backgroundColor: s.overdue ? "#EF4444" : BAR_COLOR[s.status] || "#C9CFD8" }} />
                        ) : null}
                        {todayLeft && <div className="absolute top-0 h-full w-[2px]" style={{ left: todayLeft, backgroundColor: NAVY, opacity: 0.4 }} />}
                      </div>

                      <span className="w-[190px] flex-shrink-0 text-right" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "11px" }}>
                        {sgeo ? `${prettyDate(s.startDate)} → ${prettyDate(s.endDate)}` : "no dates set"} · {s.progress}%
                      </span>
                    </div>
                  );
                })}

                {row.stages.length === 0 && (
                  <p className="mt-2" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>No stages added for this project yet.</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </AdminLayout>
  );
}
