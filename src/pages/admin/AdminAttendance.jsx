import { useEffect, useState } from "react";
import { Users, CircleCheck, CircleX, CircleAlert, Plane, User, ChevronLeft, ChevronRight, CalendarCheck } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

const NAVY = "#010D14";
const GOLD = "#FFB703";

const STATUSES = [
  { key: "Present", bg: "#16A34A" },
  { key: "Absent", bg: "#DC2626" },
  { key: "Half Day", bg: "#F59E0B" },
  { key: "Leave", bg: "#6366F1" },
];

const STATUS_BG = Object.fromEntries(STATUSES.map((s) => [s.key, s.bg]));

const todayString = () => new Date().toISOString().slice(0, 10);

// Shift a YYYY-MM-DD string by n days without touching timezones
const shiftDate = (dateStr, days) => {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + days);
  return dt.toISOString().slice(0, 10);
};

const prettyDate = (dateStr) => {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
};

function StatCard({ icon: Icon, value, label, accent }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-black/5">
      <span className="grid h-[40px] w-[40px] flex-shrink-0 place-items-center rounded-full" style={{ backgroundColor: `${accent}22` }}>
        <Icon style={{ width: "1.05rem", height: "1.05rem", color: accent }} />
      </span>
      <div>
        <p className="font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "22px", lineHeight: 1 }}>{value}</p>
        <p style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "12px" }}>{label}</p>
      </div>
    </div>
  );
}

export default function AdminAttendance() {
  const [tab, setTab] = useState("mark");
  const [date, setDate] = useState(todayString());
  const [rows, setRows] = useState([]);
  const [stats, setStats] = useState({});
  const [summary, setSummary] = useState([]);
  const [range, setRange] = useState({ from: `${todayString().slice(0, 7)}-01`, to: todayString() });
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);

  const loadDay = async (d = date) => {
    setLoading(true);
    try {
      const { data } = await api.get("/attendance", { params: { date: d } });
      setRows(data.rows);
      setStats(data.stats);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Could not load attendance");
    } finally {
      setLoading(false);
    }
  };

  const loadSummary = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/attendance/summary", { params: range });
      setSummary(data.summary);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Could not load the summary");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (tab === "mark") loadDay(date);
  }, [date, tab]);

  useEffect(() => {
    if (tab === "summary") loadSummary();
  }, [tab, range.from, range.to]);

  const mark = async (workerId, status) => {
    setError("");
    setNotice("");

    // Clicking the same status again clears it
    const current = rows.find((r) => r.workerId === workerId)?.status;
    const next = current === status ? null : status;

    setRows((list) => list.map((r) => (r.workerId === workerId ? { ...r, status: next } : r)));

    try {
      await api.post("/attendance/mark", { workerId, date, status: next });
      await loadDay(date);
    } catch (err) {
      setError(err.response?.data?.message || "Could not mark attendance");
      await loadDay(date);
    }
  };

  const markAll = async (status) => {
    if (!window.confirm(`Mark all workers ${status} for ${prettyDate(date)}?`)) return;
    setError("");

    try {
      const { data } = await api.post("/attendance/mark-all", { date, status });
      setNotice(data.message);
      await loadDay(date);
    } catch (err) {
      setError(err.response?.data?.message || "Could not mark everyone");
    }
  };

  return (
    <AdminLayout title="Attendance">
      <div className="mb-6 flex flex-wrap gap-2 border-b border-black/10">
        {[
          { key: "mark", label: "Mark Attendance" },
          { key: "summary", label: "Summary & Absent Days" },
        ].map((t) => {
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className="relative -mb-px transition-colors duration-200"
              style={{
                color: active ? NAVY : "#8A94A6",
                fontFamily: "Roboto",
                fontSize: "15px",
                fontWeight: active ? 700 : 500,
                padding: "12px 22px",
                borderBottom: `3px solid ${active ? GOLD : "transparent"}`,
              }}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {error && <div className="mb-5 rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>}
      {notice && <div className="mb-5 rounded-xl bg-green-50 p-4 text-green-800 ring-1 ring-green-200">{notice}</div>}

      {tab === "mark" && (
        <>
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => setDate((d) => shiftDate(d, -1))} title="Previous day" className="grid h-[42px] w-[42px] place-items-center rounded-lg transition-colors hover:bg-[#010D14] hover:text-white" style={{ backgroundColor: "#FFFFFF", color: NAVY }}>
              <ChevronLeft style={{ width: "1rem", height: "1rem" }} />
            </button>

            <input type="date" value={date} max={todayString()} onChange={(e) => setDate(e.target.value)} className="rounded-lg border border-black/10 bg-white px-4 py-2.5 outline-none focus:border-[#FFB703]" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "14px" }} />

            <button type="button" onClick={() => setDate((d) => shiftDate(d, 1))} disabled={date >= todayString()} title="Next day" className="grid h-[42px] w-[42px] place-items-center rounded-lg transition-colors hover:bg-[#010D14] hover:text-white disabled:cursor-not-allowed disabled:opacity-40" style={{ backgroundColor: "#FFFFFF", color: NAVY }}>
              <ChevronRight style={{ width: "1rem", height: "1rem" }} />
            </button>

            <span className="font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "15px" }}>{prettyDate(date)}</span>

            {date !== todayString() && (
              <button type="button" onClick={() => setDate(todayString())} className="rounded-lg px-3 py-2 font-bold transition-colors hover:bg-[#010D14] hover:text-white" style={{ backgroundColor: "#EFF3FA", color: NAVY, fontFamily: "Roboto", fontSize: "12px" }}>
                Today
              </button>
            )}

            <button type="button" onClick={() => markAll("Present")} className="ml-auto flex items-center gap-2 rounded-lg font-bold text-white transition-opacity hover:opacity-90" style={{ backgroundColor: "#16A34A", fontFamily: "Roboto", fontSize: "13px", padding: "11px 20px" }}>
              <CalendarCheck style={{ width: "0.9rem", height: "0.9rem" }} />
              Mark All Present
            </button>
          </div>

          <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
            <StatCard icon={Users} value={stats.totalWorkers ?? 0} label="Total Workers" accent="#3B82F6" />
            <StatCard icon={CircleCheck} value={stats.present ?? 0} label="Present" accent="#16A34A" />
            <StatCard icon={CircleX} value={stats.absent ?? 0} label="Absent" accent="#DC2626" />
            <StatCard icon={CircleAlert} value={stats.halfDay ?? 0} label="Half Day" accent="#F59E0B" />
            <StatCard icon={Plane} value={stats.notMarked ?? 0} label="Not Marked" accent="#8A94A6" />
          </div>

          {loading && <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>}

          {!loading && rows.length === 0 && (
            <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5">
              <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>
                No active workers yet. Add them under <strong>Worker → Add Worker</strong> first.
              </p>
            </div>
          )}

          {rows.length > 0 && (
            <div className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5">
              {rows.map((r) => (
                <div key={r.workerId} className="flex flex-wrap items-center gap-4 border-b border-black/5 p-4 last:border-b-0">
                  {r.photo ? (
                    <img src={r.photo} alt={r.name} className="h-[40px] w-[40px] rounded-full object-cover" />
                  ) : (
                    <span className="grid h-[40px] w-[40px] place-items-center rounded-full" style={{ backgroundColor: "#E8EAEE" }}>
                      <User style={{ width: "1rem", height: "1rem", color: "#9AA3AF" }} />
                    </span>
                  )}

                  <div className="min-w-[160px] flex-1">
                    <p className="font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "15px" }}>{r.name}</p>
                    <p style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>{r.code} · {r.role}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {STATUSES.map((s) => {
                      const active = r.status === s.key;
                      return (
                        <button
                          key={s.key}
                          type="button"
                          onClick={() => mark(r.workerId, s.key)}
                          title={active ? "Click again to clear" : `Mark ${s.key}`}
                          className="rounded-lg font-bold transition-all duration-200"
                          style={{
                            backgroundColor: active ? s.bg : "#EFF3FA",
                            color: active ? "#FFFFFF" : "#5A6472",
                            fontFamily: "Roboto",
                            fontSize: "13px",
                            padding: "9px 16px",
                          }}
                        >
                          {s.key}
                        </button>
                      );
                    })}
                  </div>

                  {!r.status && (
                    <span className="rounded-full px-3 py-[3px] font-bold" style={{ backgroundColor: "#EFF3FA", color: "#8A94A6", fontSize: "10px" }}>NOT MARKED</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {tab === "summary" && (
        <>
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <label style={{ color: NAVY, fontFamily: "Roboto", fontSize: "13px", fontWeight: 700 }}>From</label>
            <input type="date" value={range.from} onChange={(e) => setRange((r) => ({ ...r, from: e.target.value }))} className="rounded-lg border border-black/10 bg-white px-4 py-2.5 outline-none focus:border-[#FFB703]" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "14px" }} />

            <label style={{ color: NAVY, fontFamily: "Roboto", fontSize: "13px", fontWeight: 700 }}>To</label>
            <input type="date" value={range.to} max={todayString()} onChange={(e) => setRange((r) => ({ ...r, to: e.target.value }))} className="rounded-lg border border-black/10 bg-white px-4 py-2.5 outline-none focus:border-[#FFB703]" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "14px" }} />
          </div>

          {loading && <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>}

          {!loading && summary.length === 0 && (
            <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5">
              <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>No active workers to summarise.</p>
            </div>
          )}

          <div className="flex flex-col gap-4">
            {summary.map((s) => (
              <div key={s.workerId} className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-black/5">
                <div className="flex flex-wrap items-center gap-4">
                  {s.photo ? (
                    <img src={s.photo} alt={s.name} className="h-[42px] w-[42px] rounded-full object-cover" />
                  ) : (
                    <span className="grid h-[42px] w-[42px] place-items-center rounded-full" style={{ backgroundColor: "#E8EAEE" }}>
                      <User style={{ width: "1.1rem", height: "1.1rem", color: "#9AA3AF" }} />
                    </span>
                  )}

                  <div className="min-w-[150px] flex-1">
                    <p className="font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "16px" }}>{s.name}</p>
                    <p style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>{s.code} · {s.role}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: "Present", value: s.present, bg: STATUS_BG.Present },
                      { label: "Absent", value: s.absent, bg: STATUS_BG.Absent },
                      { label: "Half Day", value: s.halfDay, bg: STATUS_BG["Half Day"] },
                      { label: "Leave", value: s.leave, bg: STATUS_BG.Leave },
                    ].map((b) => (
                      <span key={b.label} className="rounded-lg px-3 py-2 font-bold text-white" style={{ backgroundColor: b.bg, fontFamily: "Roboto", fontSize: "12px" }}>
                        {b.label}: {b.value}
                      </span>
                    ))}

                    <span className="rounded-lg px-3 py-2 font-bold" style={{ backgroundColor: "#EFF3FA", color: NAVY, fontFamily: "Roboto", fontSize: "12px" }} title="Present days + half days counted as 0.5">
                      Payable: {s.payableDays}
                    </span>
                  </div>
                </div>

                {s.absentDates.length > 0 && (
                  <div className="mt-4 border-t border-black/5 pt-4">
                    <p className="mb-2 font-bold" style={{ color: "#DC2626", fontFamily: "Roboto", fontSize: "12px" }}>Absent on these dates</p>
                    <div className="flex flex-wrap gap-2">
                      {s.absentDates.map((d) => (
                        <span key={d} className="rounded-md px-2 py-1" style={{ backgroundColor: "#FDECEC", color: "#991B1B", fontFamily: "Roboto", fontSize: "12px" }}>{prettyDate(d)}</span>
                      ))}
                    </div>
                  </div>
                )}

                {s.leaveDates.length > 0 && (
                  <div className="mt-3">
                    <p className="mb-2 font-bold" style={{ color: "#4F46E5", fontFamily: "Roboto", fontSize: "12px" }}>On leave</p>
                    <div className="flex flex-wrap gap-2">
                      {s.leaveDates.map((d) => (
                        <span key={d} className="rounded-md px-2 py-1" style={{ backgroundColor: "#EEF2FF", color: "#3730A3", fontFamily: "Roboto", fontSize: "12px" }}>{prettyDate(d)}</span>
                      ))}
                    </div>
                  </div>
                )}

                {s.marked === 0 && (
                  <p className="mt-3" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>Nothing marked for this worker in the selected dates.</p>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </AdminLayout>
  );
}
