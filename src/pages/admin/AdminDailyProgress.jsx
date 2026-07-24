import { useEffect, useState } from "react";
import { ClipboardList, Users, TriangleAlert, CalendarDays, Plus, X, Trash2, Pencil } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

const NAVY = "#010D14";
const GOLD = "#FFB703";

const todayString = () => new Date().toISOString().slice(0, 10);

const emptyForm = {
  project: "",
  stage: "",
  stageName: "",
  date: todayString(),
  workDone: "",
  workersCount: 0,
  machinesUsed: "",
  weather: "",
  issues: "",
  notes: "",
};

const inputClass =
  "w-full rounded-lg border border-black/10 px-3 py-2.5 outline-none transition-colors focus:border-[#FFB703]";
const inputStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "14px" };
const labelStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "13px", fontWeight: 700 };

const prettyDate = (d) =>
  d ? new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }) : "—";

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

export default function AdminDailyProgress() {
  const [entries, setEntries] = useState([]);
  const [stats, setStats] = useState({});
  const [projects, setProjects] = useState([]);
  const [stages, setStages] = useState([]);
  const [options, setOptions] = useState({ weatherOptions: [] });
  const [projectFilter, setProjectFilter] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      const params = {};
      if (projectFilter) params.project = projectFilter;
      if (from) params.from = from;
      if (to) params.to = to;

      const { data } = await api.get("/managed-projects/daily-progress", { params });
      setEntries(data.entries);
      setStats(data.stats);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load the daily reports");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [projectFilter, from, to]);

  useEffect(() => {
    api.get("/managed-projects").then(({ data }) => setProjects(data.projects)).catch(() => {});
    api.get("/managed-projects/options").then(({ data }) => setOptions(data)).catch(() => {});
  }, []);

  // Stage list follows the project chosen in the form
  useEffect(() => {
    if (!form.project) {
      setStages([]);
      return;
    }
    api
      .get(`/managed-projects/${form.project}/stages`)
      .then(({ data }) => setStages(data.stages))
      .catch(() => setStages([]));
  }, [form.project]);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleStage = (e) => {
    const id = e.target.value;
    const s = stages.find((x) => x._id === id);
    setForm((f) => ({ ...f, stage: id, stageName: s?.name || "" }));
  };

  const resetForm = () => setForm({ ...emptyForm, project: projectFilter || "" });

  const startEdit = (r) => {
    setForm({
      project: r.project?._id || r.project || "",
      stage: r.stage || "",
      stageName: r.stageName || "",
      date: r.date,
      workDone: r.workDone,
      workersCount: r.workersCount ?? 0,
      machinesUsed: r.machinesUsed || "",
      weather: r.weather || "",
      issues: r.issues || "",
      notes: r.notes || "",
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setNotice("");
    setSaving(true);

    try {
      await api.post("/managed-projects/daily-progress", form);
      setNotice("Daily progress saved");
      resetForm();
      setShowForm(false);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save the report");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (r) => {
    if (!window.confirm(`Delete the report for ${prettyDate(r.date)}?`)) return;
    try {
      await api.delete(`/managed-projects/daily-progress/${r._id}`);
      setNotice("Report deleted");
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete the report");
    }
  };

  return (
    <AdminLayout title="Daily Progress Reports">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <StatCard icon={ClipboardList} value={stats.reports ?? 0} label="Reports" bar="#3B82F6" iconBg="#DBEAFE" iconColor="#3B82F6" />
        <StatCard icon={Users} value={stats.totalWorkerDays ?? 0} label="Total Worker Days" bar="#A855F7" iconBg="#F3E8FF" iconColor="#A855F7" />
        <StatCard icon={TriangleAlert} value={stats.withIssues ?? 0} label="Days With Issues" bar="#EF4444" iconBg="#FEE2E2" iconColor="#EF4444" />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <select value={projectFilter} onChange={(e) => setProjectFilter(e.target.value)} className="min-w-[220px] flex-1 rounded-lg border border-black/10 bg-white px-4 py-3 outline-none focus:border-[#FFB703]" style={inputStyle}>
          <option value="">All Projects</option>
          {projects.map((p) => (
            <option key={p._id} value={p._id}>{p.code ? `${p.code} · ` : ""}{p.name}</option>
          ))}
        </select>

        <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} title="From" className="rounded-lg border border-black/10 bg-white px-4 py-3 outline-none focus:border-[#FFB703]" style={inputStyle} />
        <input type="date" value={to} onChange={(e) => setTo(e.target.value)} title="To" className="rounded-lg border border-black/10 bg-white px-4 py-3 outline-none focus:border-[#FFB703]" style={inputStyle} />

        <button
          type="button"
          onClick={() => {
            if (showForm) {
              setShowForm(false);
              resetForm();
            } else {
              resetForm();
              setShowForm(true);
            }
          }}
          className="flex items-center gap-2 rounded-lg font-bold uppercase transition-all duration-300 hover:bg-[#010D14] hover:text-white"
          style={{ backgroundColor: showForm ? "#E8EAEE" : GOLD, color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "12px 24px" }}
        >
          {showForm ? <X style={{ width: "1rem", height: "1rem" }} /> : <Plus style={{ width: "1rem", height: "1rem" }} />}
          {showForm ? "Close Form" : "Add Report"}
        </button>
      </div>

      {error && <div className="mt-5 rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>}
      {notice && <div className="mt-5 rounded-xl bg-green-50 p-4 text-green-800 ring-1 ring-green-200">{notice}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="mt-6 rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
          <h2 className="mb-6 flex items-center gap-2 font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "18px" }}>
            <CalendarDays style={{ width: "1rem", height: "1rem", color: GOLD }} />
            Daily Progress Report
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            <Field label="Project" required>
              <select name="project" value={form.project} onChange={handleChange} required className={inputClass} style={inputStyle}>
                <option value="">— Select —</option>
                {projects.map((p) => (
                  <option key={p._id} value={p._id}>{p.code ? `${p.code} · ` : ""}{p.name}</option>
                ))}
              </select>
            </Field>

            <Field label="Stage">
              <select name="stage" value={form.stage} onChange={handleStage} className={inputClass} style={inputStyle}>
                <option value="">— None —</option>
                {stages.map((s) => (
                  <option key={s._id} value={s._id}>{s.name}</option>
                ))}
              </select>
            </Field>

            <Field label="Date" required>
              <input type="date" name="date" value={form.date} onChange={handleChange} required className={inputClass} style={inputStyle} />
              <p className="mt-1" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "11px" }}>
                One report per project per day — saving again overwrites it.
              </p>
            </Field>

            <div className="md:col-span-2 xl:col-span-3">
              <Field label="Work Done" required>
                <textarea name="workDone" value={form.workDone} onChange={handleChange} required rows={3} placeholder="What was completed on site today…" className={inputClass} style={inputStyle} />
              </Field>
            </div>

            <Field label="Workers On Site">
              <input type="number" min="0" name="workersCount" value={form.workersCount} onChange={handleChange} className={inputClass} style={inputStyle} />
            </Field>

            <Field label="Machines Used">
              <input name="machinesUsed" value={form.machinesUsed} onChange={handleChange} placeholder="e.g. JCB 3DX, 2 tippers" className={inputClass} style={inputStyle} />
            </Field>

            <Field label="Weather">
              <select name="weather" value={form.weather} onChange={handleChange} className={inputClass} style={inputStyle}>
                <option value="">— Not recorded —</option>
                {(options.weatherOptions || []).map((w) => (
                  <option key={w} value={w}>{w}</option>
                ))}
              </select>
            </Field>

            <div className="md:col-span-2 xl:col-span-3">
              <Field label="Issues / Delays">
                <textarea name="issues" value={form.issues} onChange={handleChange} rows={2} placeholder="Anything that held work up…" className={inputClass} style={inputStyle} />
              </Field>
            </div>

            <div className="md:col-span-2 xl:col-span-3">
              <Field label="Notes">
                <textarea name="notes" value={form.notes} onChange={handleChange} rows={2} placeholder="Any remarks…" className={inputClass} style={inputStyle} />
              </Field>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button type="submit" disabled={saving} className="flex items-center gap-2 rounded-lg font-bold uppercase transition-all duration-300 hover:bg-[#010D14] hover:text-white disabled:opacity-60" style={{ backgroundColor: GOLD, color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "13px 30px" }}>
              <Plus style={{ width: "1rem", height: "1rem" }} />
              {saving ? "Saving…" : "Save Report"}
            </button>

            <button type="button" onClick={() => { setShowForm(false); resetForm(); }} className="rounded-lg font-bold transition-colors hover:bg-[#E8EAEE]" style={{ backgroundColor: "#FFFFFF", color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "13px 24px" }}>
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="mt-6">
        {loading && <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>}

        {!loading && entries.length === 0 && (
          <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5">
            <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>
              No reports for this project or date range. Click Add Report to log a day.
            </p>
          </div>
        )}

        {entries.length > 0 && (
          <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-black/5">
            <table className="w-full min-w-[980px] border-collapse">
              <thead>
                <tr style={{ backgroundColor: "#EFF3FA" }}>
                  {["Date", "Project", "Stage", "Work Done", "Workers", "Weather", "Issues", ""].map((h) => (
                    <th key={h} className="text-left" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "12px", fontWeight: 700, letterSpacing: "1px", padding: "14px 18px", textTransform: "uppercase" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {entries.map((r) => (
                  <tr key={r._id} className="border-t border-black/5">
                    <td style={{ padding: "14px 18px", color: NAVY, fontFamily: "Roboto", fontSize: "13px", fontWeight: 700 }}>{prettyDate(r.date)}</td>

                    <td style={{ padding: "14px 18px", fontFamily: "Roboto", fontSize: "13px" }}>
                      <span style={{ color: NAVY }}>{r.project?.name || "—"}</span>
                      {r.project?.code && (
                        <>
                          <br />
                          <span style={{ color: "#8A94A6", fontSize: "11px" }}>{r.project.code}</span>
                        </>
                      )}
                    </td>

                    <td style={{ padding: "14px 18px", color: "#333333", fontFamily: "Roboto", fontSize: "13px" }}>{r.stageName || "—"}</td>

                    <td style={{ padding: "14px 18px", color: "#333333", fontFamily: "Roboto", fontSize: "13px", maxWidth: "280px" }}>
                      {r.workDone}
                      {r.machinesUsed && <p style={{ color: "#8A94A6", fontSize: "11px" }}>Machines: {r.machinesUsed}</p>}
                    </td>

                    <td style={{ padding: "14px 18px", color: NAVY, fontFamily: "Roboto", fontSize: "13px" }}>{r.workersCount || 0}</td>

                    <td style={{ padding: "14px 18px" }}>
                      {r.weather ? (
                        <span className="rounded-full px-3 py-[3px] font-bold" style={{ backgroundColor: "#EFF3FA", color: NAVY, fontSize: "10px" }}>{r.weather}</span>
                      ) : (
                        <span style={{ color: "#C9CFD8", fontSize: "12px" }}>—</span>
                      )}
                    </td>

                    <td style={{ padding: "14px 18px" }}>
                      {r.issues?.trim() ? (
                        <span className="rounded-full px-3 py-[3px] font-bold" style={{ backgroundColor: "#FEE2E2", color: "#991B1B", fontSize: "10px" }}>{r.issues}</span>
                      ) : (
                        <span style={{ color: "#C9CFD8", fontSize: "12px" }}>—</span>
                      )}
                    </td>

                    <td style={{ padding: "14px 18px" }}>
                      <div className="flex justify-end gap-2">
                        <button type="button" onClick={() => startEdit(r)} title="Edit" className="grid h-[34px] w-[34px] place-items-center rounded-lg transition-colors hover:bg-[#010D14] hover:text-white" style={{ backgroundColor: "#EFF3FA", color: NAVY }}>
                          <Pencil style={{ width: "0.85rem", height: "0.85rem" }} />
                        </button>

                        <button type="button" onClick={() => remove(r)} title="Delete" className="grid h-[34px] w-[34px] place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-600 hover:text-white" style={{ backgroundColor: "#FDECEC" }}>
                          <Trash2 style={{ width: "0.85rem", height: "0.85rem" }} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
