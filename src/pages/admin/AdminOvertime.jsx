import { useEffect, useMemo, useState } from "react";
import { Clock, Timer, Wallet, CircleAlert, User, Plus, X, Trash2, Check } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

const NAVY = "#010D14";
const GOLD = "#FFB703";

const todayString = () => new Date().toISOString().slice(0, 10);
const thisMonth = () => new Date().toISOString().slice(0, 7);

const rupees = (v) => `₹${Number(v || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

const prettyDate = (d) =>
  d ? new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { weekday: "short", day: "2-digit", month: "short", timeZone: "UTC" }) : "";

const prettyMonth = (m) => {
  const [y, mo] = m.split("-").map(Number);
  return new Date(Date.UTC(y, mo - 1, 1)).toLocaleDateString("en-IN", { month: "long", year: "numeric", timeZone: "UTC" });
};

const emptyForm = { workerId: "", date: todayString(), hours: "", ratePerHour: "", status: "Approved", notes: "" };

const inputClass =
  "w-full rounded-lg border border-black/10 px-3 py-2.5 outline-none transition-colors focus:border-[#FFB703]";
const inputStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "14px" };
const labelStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "13px", fontWeight: 700 };

const STATUS_BG = { Approved: "#C7F0DB", Pending: "#FFE3A3", Rejected: "#FDECEC" };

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

function Field({ label, required, children }) {
  return (
    <div>
      <label className="mb-2 block" style={labelStyle}>
        {label}
        {required && <span style={{ color: "#DC2626" }}> *</span>}
      </label>
      {children}
    </div>
  );
}

export default function AdminOvertime() {
  const [month, setMonth] = useState(thisMonth());
  const [entries, setEntries] = useState([]);
  const [summary, setSummary] = useState([]);
  const [stats, setStats] = useState({});
  const [workers, setWorkers] = useState([]);
  const [hoursPerDay, setHoursPerDay] = useState(8);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async (m = month) => {
    setLoading(true);
    try {
      const { data } = await api.get("/overtime", { params: { month: m } });
      setEntries(data.entries);
      setSummary(data.summary);
      setStats(data.stats);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Could not load overtime");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(month);
  }, [month]);

  useEffect(() => {
    api
      .get("/overtime/options")
      .then(({ data }) => {
        setWorkers(data.workers || []);
        setHoursPerDay(data.hoursPerDay || 8);
      })
      .catch(() => setWorkers([]));
  }, []);

  const picked = workers.find((w) => w._id === form.workerId);
  const effectiveRate = form.ratePerHour !== "" ? Number(form.ratePerHour) : picked?.suggestedRate || 0;

  const previewAmount = useMemo(
    () => Math.round((Number(form.hours) || 0) * effectiveRate * 100) / 100,
    [form.hours, effectiveRate]
  );

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setNotice("");
    setSaving(true);

    try {
      await api.post("/overtime", { ...form, ratePerHour: effectiveRate });
      setNotice("Overtime saved");
      setForm({ ...emptyForm, date: form.date });
      setShowForm(false);
      await load(month);
    } catch (err) {
      setError(err.response?.data?.message || "Could not save overtime");
    } finally {
      setSaving(false);
    }
  };

  const setStatus = async (entry, status) => {
    try {
      await api.put(`/overtime/${entry._id}`, { status });
      await load(month);
    } catch (err) {
      setError(err.response?.data?.message || "Could not update the entry");
    }
  };

  const remove = async (entry) => {
    if (!window.confirm(`Delete ${entry.hours}h overtime for ${entry.worker.name}?`)) return;
    try {
      await api.delete(`/overtime/${entry._id}`);
      await load(month);
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete the entry");
    }
  };

  return (
    <AdminLayout title="Overtime">
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <input type="month" value={month} max={thisMonth()} onChange={(e) => setMonth(e.target.value)} className="rounded-lg border border-black/10 bg-white px-4 py-2.5 outline-none focus:border-[#FFB703]" style={inputStyle} />
        <span className="font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "15px" }}>{prettyMonth(month)}</span>

        <button
          type="button"
          onClick={() => {
            if (showForm) setShowForm(false);
            else {
              setForm({ ...emptyForm, date: todayString() });
              setShowForm(true);
            }
          }}
          className="ml-auto flex items-center gap-2 rounded-lg font-bold uppercase transition-all duration-300 hover:bg-[#010D14] hover:text-white"
          style={{ backgroundColor: showForm ? "#E8EAEE" : GOLD, color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "12px 24px" }}
        >
          {showForm ? <X style={{ width: "1rem", height: "1rem" }} /> : <Plus style={{ width: "1rem", height: "1rem" }} />}
          {showForm ? "Close Form" : "Add Overtime"}
        </button>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard icon={Timer} value={stats.entries ?? 0} label="Entries" accent="#3B82F6" />
        <StatCard icon={Clock} value={`${stats.totalHours ?? 0} h`} label="Approved Hours" accent="#6366F1" />
        <StatCard icon={Wallet} value={rupees(stats.totalAmount)} label="Overtime Payable" accent="#16A34A" />
        <StatCard icon={CircleAlert} value={stats.pending ?? 0} label="Pending Approval" accent="#F59E0B" />
      </div>

      {error && <div className="mb-5 rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>}
      {notice && <div className="mb-5 rounded-xl bg-green-50 p-4 text-green-800 ring-1 ring-green-200">{notice}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-8 rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
          <h2 className="mb-6 flex items-center gap-2 font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "18px" }}>
            <Clock style={{ width: "1rem", height: "1rem", color: GOLD }} />
            Add Overtime
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            <Field label="Worker" required>
              <select name="workerId" value={form.workerId} onChange={handleChange} required className={inputClass} style={inputStyle}>
                <option value="">Select worker</option>
                {workers.map((w) => (
                  <option key={w._id} value={w._id}>{w.name} ({w.code})</option>
                ))}
              </select>
            </Field>

            <Field label="Date" required>
              <input type="date" name="date" value={form.date} max={todayString()} onChange={handleChange} required className={inputClass} style={inputStyle} />
            </Field>

            <Field label="Extra Hours" required>
              <input type="number" name="hours" value={form.hours} onChange={handleChange} required min="0.5" max="16" step="0.5" placeholder="e.g. 2.5" className={inputClass} style={inputStyle} />
            </Field>

            <Field label="Rate / Hour (₹)">
              <input type="number" name="ratePerHour" value={form.ratePerHour} onChange={handleChange} min="0" step="0.01" placeholder={picked ? String(picked.suggestedRate) : "0"} className={inputClass} style={inputStyle} />
              {picked && (
                <p className="mt-1" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "11px" }}>
                  Suggested {rupees(picked.suggestedRate)} — from {picked.salaryType || "salary"} {rupees(picked.salaryAmount)} ÷ {hoursPerDay}h day
                </p>
              )}
            </Field>

            <Field label="Status">
              <select name="status" value={form.status} onChange={handleChange} className={inputClass} style={inputStyle}>
                <option value="Approved">Approved</option>
                <option value="Pending">Pending</option>
                <option value="Rejected">Rejected</option>
              </select>
            </Field>

            <div className="md:col-span-2 xl:col-span-3">
              <Field label="Notes">
                <input name="notes" value={form.notes} onChange={handleChange} placeholder="e.g. Night shift concrete pour" className={inputClass} style={inputStyle} />
              </Field>
            </div>
          </div>

          <div className="mt-6 rounded-lg p-4" style={{ backgroundColor: "#EFF3FA" }}>
            <p style={{ color: NAVY, fontFamily: "Roboto", fontSize: "14px" }}>
              <span style={{ fontWeight: 700 }}>Overtime Amount: </span>
              <span style={{ fontWeight: 700, color: "#16A34A" }}>{rupees(previewAmount)}</span>
              <span style={{ color: "#8A94A6" }}> ({form.hours || 0} h × {rupees(effectiveRate)})</span>
            </p>
            <p className="mt-1" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>
              Approved overtime is added to the worker's salary for that month automatically.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button type="submit" disabled={saving} className="flex items-center gap-2 rounded-lg font-bold uppercase transition-all duration-300 hover:bg-[#010D14] hover:text-white disabled:opacity-60" style={{ backgroundColor: GOLD, color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "13px 30px" }}>
              <Check style={{ width: "1rem", height: "1rem" }} />
              {saving ? "Saving…" : "Save Overtime"}
            </button>

            <button type="button" onClick={() => setShowForm(false)} className="rounded-lg font-bold transition-colors hover:bg-[#E8EAEE]" style={{ backgroundColor: "#FFFFFF", color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "13px 24px" }}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {summary.length > 0 && (
        <div className="mb-6">
          <p className="mb-3 font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "14px" }}>
            {prettyMonth(month)} — approved totals per worker
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {summary.map((s) => (
              <div key={s.workerId} className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-black/5">
                {s.photo ? (
                  <img src={s.photo} alt={s.name} className="h-[38px] w-[38px] rounded-full object-cover" />
                ) : (
                  <span className="grid h-[38px] w-[38px] place-items-center rounded-full" style={{ backgroundColor: "#E8EAEE" }}>
                    <User style={{ width: "1rem", height: "1rem", color: "#9AA3AF" }} />
                  </span>
                )}
                <div className="min-w-0">
                  <p className="truncate font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "14px" }}>{s.name}</p>
                  <p style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "12px" }}>
                    {s.hours} h · {s.days} day{s.days > 1 ? "s" : ""} · <strong style={{ color: "#16A34A" }}>{rupees(s.amount)}</strong>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {loading && <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>}

      {!loading && entries.length === 0 && (
        <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5">
          <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>
            {workers.length === 0 ? "No active workers yet. Add them under Worker → Add Worker first." : `No overtime recorded in ${prettyMonth(month)}.`}
          </p>
        </div>
      )}

      {entries.length > 0 && (
        <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-black/5">
          <table className="w-full min-w-[880px] border-collapse">
            <thead>
              <tr style={{ backgroundColor: "#EFF3FA" }}>
                {["Worker", "Date", "Hours", "Rate/Hr", "Amount", "Notes", "Status", ""].map((h) => (
                  <th key={h} className="text-left" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "12px", fontWeight: 700, letterSpacing: "1px", padding: "14px 16px", textTransform: "uppercase" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {entries.map((e) => (
                <tr key={e._id} className="border-t border-black/5">
                  <td style={{ padding: "12px 16px" }}>
                    <div className="flex items-center gap-2">
                      {e.worker.photo ? (
                        <img src={e.worker.photo} alt={e.worker.name} className="h-[32px] w-[32px] rounded-full object-cover" />
                      ) : (
                        <span className="grid h-[32px] w-[32px] place-items-center rounded-full" style={{ backgroundColor: "#E8EAEE" }}>
                          <User style={{ width: "0.85rem", height: "0.85rem", color: "#9AA3AF" }} />
                        </span>
                      )}
                      <div>
                        <p className="font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "13px" }}>{e.worker.name}</p>
                        <p style={{ color: "#8A94A6", fontSize: "11px" }}>{e.worker.workerId}</p>
                      </div>
                    </div>
                  </td>

                  <td style={{ padding: "12px 16px", color: NAVY, fontFamily: "Roboto", fontSize: "13px" }}>{prettyDate(e.date)}</td>

                  <td style={{ padding: "12px 16px" }}>
                    <span className="rounded-md px-2 py-1 font-bold" style={{ backgroundColor: "#EEF2FF", color: "#4F46E5", fontSize: "12px" }}>{e.hours} h</span>
                  </td>

                  <td style={{ padding: "12px 16px", color: "#5A6472", fontFamily: "Roboto", fontSize: "13px" }}>{rupees(e.ratePerHour)}</td>

                  <td style={{ padding: "12px 16px" }}>
                    <span className="font-bold" style={{ color: "#16A34A", fontFamily: "Roboto", fontSize: "14px" }}>{rupees(e.amount)}</span>
                  </td>

                  <td className="max-w-[160px] truncate" style={{ padding: "12px 16px", color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }} title={e.notes}>
                    {e.notes || "—"}
                  </td>

                  <td style={{ padding: "12px 16px" }}>
                    <select
                      value={e.status}
                      onChange={(ev) => setStatus(e, ev.target.value)}
                      className="rounded-full border-0 px-3 py-1 font-bold outline-none"
                      style={{ backgroundColor: STATUS_BG[e.status], color: NAVY, fontSize: "11px", fontFamily: "Roboto" }}
                    >
                      <option value="Approved">Approved</option>
                      <option value="Pending">Pending</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </td>

                  <td style={{ padding: "12px 16px" }}>
                    <div className="flex justify-end">
                      <button type="button" onClick={() => remove(e)} title="Delete entry" className="grid h-[32px] w-[32px] place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-600 hover:text-white" style={{ backgroundColor: "#FDECEC" }}>
                        <Trash2 style={{ width: "0.8rem", height: "0.8rem" }} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-4" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>
        Only <strong>Approved</strong> overtime is counted and added to that month's salary. One entry per worker per day.
      </p>
    </AdminLayout>
  );
}
