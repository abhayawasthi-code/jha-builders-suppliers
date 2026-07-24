import { useEffect, useState } from "react";
import { Users, Wallet, CircleCheck, Clock, User, Save, RotateCcw, TriangleAlert } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

const NAVY = "#010D14";

const thisMonth = () => new Date().toISOString().slice(0, 7);

const rupees = (v) => `₹${Number(v || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

const prettyMonth = (m) => {
  const [y, mo] = m.split("-").map(Number);
  return new Date(Date.UTC(y, mo - 1, 1)).toLocaleDateString("en-IN", { month: "long", year: "numeric", timeZone: "UTC" });
};

const cellStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "13px" };

// Greys out the cell once the salary is paid
const cellClass = (paid) =>
  `w-full rounded-md border border-black/10 px-2 py-1.5 outline-none transition-colors focus:border-[#FFB703] ${
    paid ? "cursor-not-allowed bg-[#EFF3FA] text-[#8A94A6]" : ""
  }`;

function StatCard({ icon: Icon, value, label, accent }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-black/5">
      <span className="grid h-[40px] w-[40px] flex-shrink-0 place-items-center rounded-full" style={{ backgroundColor: `${accent}22` }}>
        <Icon style={{ width: "1.05rem", height: "1.05rem", color: accent }} />
      </span>
      <div className="min-w-0">
        <p className="truncate font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "20px", lineHeight: 1.2 }}>{value}</p>
        <p style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "12px" }}>{label}</p>
      </div>
    </div>
  );
}

export default function AdminSalary() {
  const [month, setMonth] = useState(thisMonth());
  const [rows, setRows] = useState([]);
  const [stats, setStats] = useState({});
  const [modes, setModes] = useState([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);

  const load = async (m = month) => {
    setLoading(true);
    try {
      const { data } = await api.get("/salaries", { params: { month: m } });
      setRows(data.rows);
      setStats(data.stats);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Could not load salaries");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(month);
  }, [month]);

  useEffect(() => {
    api.get("/salaries/options").then(({ data }) => setModes(data.modes)).catch(() => setModes([]));
  }, []);

  // Recalculate net on screen as the admin types
  const patchRow = (workerId, patch) => {
    setRows((list) =>
      list.map((r) => {
        if (r.workerId !== workerId) return r;

        const next = { ...r, ...patch };
        const num = (v) => Number(v) || 0;
        next.net =
          Math.round((num(next.gross) + num(next.overtime) + num(next.bonus) - num(next.advance) - num(next.deduction)) * 100) / 100;
        return next;
      })
    );
  };

  const save = async (row, overrides = {}) => {
    setError("");
    setNotice("");
    setSavingId(row.workerId);

    try {
      await api.post("/salaries/save", {
        workerId: row.workerId,
        month,
        salaryType: row.salaryType,
        rate: row.rate,
        payableDays: row.payableDays,
        gross: row.gross,
        overtime: row.overtime,
        overtimeHours: row.overtimeHours,
        advance: row.advance,
        bonus: row.bonus,
        deduction: row.deduction,
        notes: row.notes,
        status: row.status,
        mode: row.mode,
        ...overrides,
      });
      setNotice(`${row.name}'s salary saved`);
      await load(month);
    } catch (err) {
      setError(err.response?.data?.message || "Could not save salary");
    } finally {
      setSavingId(null);
    }
  };

  // Pull the payable days from attendance again and recalc the gross
  const resync = (row) => {
    const days = row.currentPayableDays;
    let gross = row.gross;

    if (row.salaryType === "Daily") gross = days * (Number(row.rate) || 0);
    else if (row.salaryType === "Weekly") gross = (days / 7) * (Number(row.rate) || 0);

    patchRow(row.workerId, { payableDays: days, gross: Math.round(gross * 100) / 100 });
  };

  return (
    <AdminLayout title="Salary">
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <input type="month" value={month} max={thisMonth()} onChange={(e) => setMonth(e.target.value)} className="rounded-lg border border-black/10 bg-white px-4 py-2.5 outline-none focus:border-[#FFB703]" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "14px" }} />
        <span className="font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "15px" }}>{prettyMonth(month)}</span>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
        <StatCard icon={Users} value={stats.totalWorkers ?? 0} label="Workers" accent="#3B82F6" />
        <StatCard icon={Wallet} value={rupees(stats.totalGross)} label="Total Gross" accent="#6366F1" />
        <StatCard icon={Wallet} value={rupees(stats.totalNet)} label="Total Net" accent="#0F766E" />
        <StatCard icon={CircleCheck} value={rupees(stats.paid)} label={`Paid (${stats.paidCount ?? 0})`} accent="#16A34A" />
        <StatCard icon={Clock} value={rupees(stats.pending)} label="Pending" accent="#DC2626" />
      </div>

      {error && <div className="mb-5 rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>}
      {notice && <div className="mb-5 rounded-xl bg-green-50 p-4 text-green-800 ring-1 ring-green-200">{notice}</div>}

      {loading && <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>}

      {!loading && rows.length === 0 && (
        <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5">
          <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>
            No active workers yet. Add them under <strong>Worker → Add Worker</strong> first.
          </p>
        </div>
      )}

      {rows.length > 0 && (
        <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-black/5">
          <table className="w-full min-w-[1150px] border-collapse">
            <thead>
              <tr style={{ backgroundColor: "#EFF3FA" }}>
                {["Worker", "Type", "Rate", "Days", "Gross", "Overtime", "Advance", "Bonus", "Deduction", "Net", "Status", ""].map((h) => (
                  <th key={h} className="text-left" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "11px", fontWeight: 700, letterSpacing: "0.5px", padding: "12px 12px", textTransform: "uppercase" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const paid = r.status === "Paid";
                const drifted = r.saved && r.payableDays !== r.currentPayableDays;

                return (
                  <tr key={r.workerId} className="border-t border-black/5" style={{ opacity: paid ? 0.75 : 1 }}>
                    <td style={{ padding: "10px 12px" }}>
                      <div className="flex items-center gap-2">
                        {r.photo ? (
                          <img src={r.photo} alt={r.name} className="h-[32px] w-[32px] rounded-full object-cover" />
                        ) : (
                          <span className="grid h-[32px] w-[32px] place-items-center rounded-full" style={{ backgroundColor: "#E8EAEE" }}>
                            <User style={{ width: "0.85rem", height: "0.85rem", color: "#9AA3AF" }} />
                          </span>
                        )}
                        <div>
                          <p className="font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "13px" }}>{r.name}</p>
                          <p style={{ color: "#8A94A6", fontSize: "11px" }}>{r.code}</p>
                        </div>
                      </div>
                    </td>

                    <td style={{ padding: "10px 12px", color: "#5A6472", fontFamily: "Roboto", fontSize: "12px" }}>{r.salaryType || "—"}</td>

                    <td style={{ padding: "10px 12px", width: "90px" }}>
                      <input type="number" min="0" value={r.rate} disabled={paid} onChange={(e) => patchRow(r.workerId, { rate: e.target.value })} className={cellClass(paid)} style={cellStyle} />
                    </td>

                    <td style={{ padding: "10px 12px", width: "90px" }}>
                      <input type="number" min="0" step="0.5" value={r.payableDays} disabled={paid} onChange={(e) => patchRow(r.workerId, { payableDays: e.target.value })} className={cellClass(paid)} style={cellStyle} />
                      {drifted && (
                        <button type="button" onClick={() => resync(r)} title={`Attendance now says ${r.currentPayableDays} days`} className="mt-1 flex items-center gap-1" style={{ color: "#B45309", fontFamily: "Roboto", fontSize: "10px" }}>
                          <TriangleAlert style={{ width: "0.7rem", height: "0.7rem" }} />
                          now {r.currentPayableDays}
                        </button>
                      )}
                    </td>

                    <td style={{ padding: "10px 12px", width: "110px" }}>
                      <input type="number" min="0" value={r.gross} disabled={paid} onChange={(e) => patchRow(r.workerId, { gross: e.target.value })} className={cellClass(paid)} style={cellStyle} />
                    </td>

                    <td style={{ padding: "10px 12px", width: "110px" }}>
                      <input type="number" min="0" value={r.overtime} disabled={paid} onChange={(e) => patchRow(r.workerId, { overtime: e.target.value })} className={cellClass(paid)} style={cellStyle} />
                      {r.overtimeHours > 0 && <p className="mt-1" style={{ color: "#8A94A6", fontSize: "10px" }}>{r.overtimeHours} h</p>}
                    </td>

                    {["advance", "bonus", "deduction"].map((field) => (
                      <td key={field} style={{ padding: "10px 12px", width: "100px" }}>
                        <input type="number" min="0" value={r[field]} disabled={paid} onChange={(e) => patchRow(r.workerId, { [field]: e.target.value })} className={cellClass(paid)} style={cellStyle} />
                      </td>
                    ))}

                    <td style={{ padding: "10px 12px" }}>
                      <span className="font-bold" style={{ color: r.net < 0 ? "#DC2626" : "#16A34A", fontFamily: "Roboto", fontSize: "14px" }}>{rupees(r.net)}</span>
                    </td>

                    <td style={{ padding: "10px 12px" }}>
                      <span className="rounded-full px-3 py-[3px] font-bold" style={{ backgroundColor: paid ? "#C7F0DB" : "#FFE3A3", color: NAVY, fontSize: "10px" }}>{r.status}</span>
                      {paid && r.paidOn && (
                        <p className="mt-1" style={{ color: "#8A94A6", fontSize: "10px" }}>
                          {r.paidOn}{r.mode ? ` · ${r.mode}` : ""}
                        </p>
                      )}
                    </td>

                    <td style={{ padding: "10px 12px" }}>
                      <div className="flex justify-end gap-2">
                        {!paid ? (
                          <>
                            <button type="button" onClick={() => save(r)} disabled={savingId === r.workerId} title="Save without paying" className="grid h-[32px] w-[32px] place-items-center rounded-lg transition-colors hover:bg-[#010D14] hover:text-white disabled:opacity-50" style={{ backgroundColor: "#EFF3FA", color: NAVY }}>
                              <Save style={{ width: "0.8rem", height: "0.8rem" }} />
                            </button>

                            <select value={r.mode} onChange={(e) => patchRow(r.workerId, { mode: e.target.value })} className="rounded-md border border-black/10 px-2 py-1.5 outline-none focus:border-[#FFB703]" style={{ ...cellStyle, fontSize: "11px" }}>
                              <option value="">Mode</option>
                              {modes.map((m) => (
                                <option key={m} value={m}>{m}</option>
                              ))}
                            </select>

                            <button
                              type="button"
                              onClick={() => {
                                if (!window.confirm(`Mark ${rupees(r.net)} as paid to ${r.name}?`)) return;
                                save(r, { status: "Paid" });
                              }}
                              disabled={savingId === r.workerId}
                              className="rounded-lg font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                              style={{ backgroundColor: "#16A34A", fontFamily: "Roboto", fontSize: "11px", padding: "8px 14px" }}
                            >
                              Mark Paid
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              if (!window.confirm(`Undo the payment for ${r.name}?`)) return;
                              save(r, { status: "Pending" });
                            }}
                            title="Undo payment"
                            className="flex items-center gap-1 rounded-lg px-3 py-2 font-bold transition-colors hover:bg-[#010D14] hover:text-white"
                            style={{ backgroundColor: "#EFF3FA", color: NAVY, fontFamily: "Roboto", fontSize: "11px" }}
                          >
                            <RotateCcw style={{ width: "0.75rem", height: "0.75rem" }} />
                            Undo
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-4" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>
        Days come from Attendance (a half day counts as 0.5). Overtime comes from the Overtime page.
        Net = Gross + Overtime + Bonus − Advance − Deduction. Paid rows lock — use Undo to edit.
      </p>
    </AdminLayout>
  );
}
