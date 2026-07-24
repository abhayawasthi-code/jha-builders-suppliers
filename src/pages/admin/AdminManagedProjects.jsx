import { useEffect, useState } from "react";
import { Building2, Hammer, CircleCheck, PauseCircle, Search, Plus, X, Pencil, Trash2, Layers } from "lucide-react";
import { Link } from "react-router-dom";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

const NAVY = "#010D14";
const GOLD = "#FFB703";

const emptyForm = {
  name: "",
  client: "",
  location: "",
  startDate: "",
  endDate: "",
  budget: "",
  spent: "",
  manager: "",
  managerName: "",
  status: "Planning",
  description: "",
  withDefaultStages: true,
};

const inputClass =
  "w-full rounded-lg border border-black/10 px-3 py-2.5 outline-none transition-colors focus:border-[#FFB703]";
const inputStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "14px" };
const labelStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "13px", fontWeight: 700 };

const rupees = (v) => `₹${Number(v || 0).toLocaleString("en-IN")}`;

const prettyDate = (d) =>
  d ? new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }) : "—";

export const STATUS_COLOR = {
  Planning: { bg: "#EFF3FA", color: "#5A6472" },
  "In Progress": { bg: "#DBEAFE", color: "#1E40AF" },
  "On Hold": { bg: "#FEF3C7", color: "#92400E" },
  Completed: { bg: "#DCFCE7", color: "#166534" },
  Cancelled: { bg: "#FEE2E2", color: "#991B1B" },
};

// Shared with the stages page
export function ProgressBar({ value = 0, height = 8 }) {
  const pct = Math.min(100, Math.max(0, Number(value) || 0));
  const colour = pct >= 100 ? "#16A34A" : pct >= 50 ? GOLD : "#3B82F6";

  return (
    <div className="flex items-center gap-2">
      <div className="h-full w-full min-w-[80px] flex-1 overflow-hidden rounded-full" style={{ backgroundColor: "#EFF3FA", height: `${height}px` }}>
        <div className="h-full rounded-full transition-all duration-300" style={{ width: `${pct}%`, backgroundColor: colour }} />
      </div>
      <span className="font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "12px" }}>{pct}%</span>
    </div>
  );
}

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

export default function AdminManagedProjects() {
  const [projects, setProjects] = useState([]);
  const [stats, setStats] = useState({});
  const [options, setOptions] = useState({ statuses: [], managers: [] });
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      const { data } = await api.get("/managed-projects");
      setProjects(data.projects);
      setStats(data.stats);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    api.get("/managed-projects/options").then(({ data }) => setOptions(data)).catch(() => {});
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const handleManager = (e) => {
    const id = e.target.value;
    const m = (options.managers || []).find((x) => x._id === id);
    setForm((f) => ({ ...f, manager: id, managerName: m?.fullName || "" }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const startEdit = (p) => {
    setEditingId(p._id);
    setForm({
      name: p.name,
      client: p.client || "",
      location: p.location || "",
      startDate: p.startDate || "",
      endDate: p.endDate || "",
      budget: p.budget || "",
      spent: p.spent || "",
      manager: p.manager || "",
      managerName: p.managerName || "",
      status: p.status,
      description: p.description || "",
      withDefaultStages: false,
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
      if (editingId) {
        await api.put(`/managed-projects/${editingId}`, form);
        setNotice("Project updated");
      } else {
        await api.post("/managed-projects", form);
        setNotice("Project created");
      }
      resetForm();
      setShowForm(false);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save the project");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (p) => {
    if (!window.confirm(`Delete "${p.name}"? Its stages and daily reports go too.`)) return;
    try {
      await api.delete(`/managed-projects/${p._id}`);
      setNotice("Project deleted");
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete the project");
    }
  };

  const visible = projects
    .filter((p) => (statusFilter === "All" ? true : p.status === statusFilter))
    .filter((p) =>
      search.trim() ? [p.name, p.code, p.client, p.location].join(" ").toLowerCase().includes(search.trim().toLowerCase()) : true
    );

  return (
    <AdminLayout title="Project Management">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard icon={Building2} value={stats.totalProjects ?? 0} label="Total Projects" bar="#3B82F6" iconBg="#DBEAFE" iconColor="#3B82F6" />
        <StatCard icon={Hammer} value={stats.inProgress ?? 0} label="In Progress" bar="#A855F7" iconBg="#F3E8FF" iconColor="#A855F7" />
        <StatCard icon={CircleCheck} value={stats.completed ?? 0} label="Completed" bar="#16A34A" iconBg="#DCFCE7" iconColor="#16A34A" />
        <StatCard icon={PauseCircle} value={stats.onHold ?? 0} label="On Hold" bar="#F59E0B" iconBg="#FEF3C7" iconColor="#F59E0B" />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-black/5">
          <p style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "12px" }}>Total Budget</p>
          <p className="font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "20px" }}>{rupees(stats.totalBudget)}</p>
        </div>
        <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-black/5">
          <p style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "12px" }}>Total Spent</p>
          <p className="font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "20px" }}>{rupees(stats.totalSpent)}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[240px] flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" style={{ width: "1rem", height: "1rem", color: "#8A94A6" }} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search projects…" className="w-full rounded-full border border-black/10 bg-white py-3 pl-11 pr-4 outline-none transition-colors focus:border-[#FFB703]" style={inputStyle} />
        </div>

        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border border-black/10 bg-white px-4 py-3 outline-none focus:border-[#FFB703]" style={inputStyle}>
          <option value="All">All Statuses</option>
          {(options.statuses || []).map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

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
          {showForm ? "Close Form" : "Add Project"}
        </button>
      </div>

      {error && <div className="mt-5 rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>}
      {notice && <div className="mt-5 rounded-xl bg-green-50 p-4 text-green-800 ring-1 ring-green-200">{notice}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="mt-6 rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
          <h2 className="mb-6 flex items-center gap-2 font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "18px" }}>
            <Building2 style={{ width: "1rem", height: "1rem", color: GOLD }} />
            {editingId ? "Edit Project" : "Add Project"}
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            <Field label="Project Name" required>
              <input name="name" value={form.name} onChange={handleChange} required placeholder="e.g. UMC Road Widening" className={inputClass} style={inputStyle} />
            </Field>

            <Field label="Client">
              <input name="client" value={form.client} onChange={handleChange} placeholder="Client name" className={inputClass} style={inputStyle} />
            </Field>

            <Field label="Location">
              <input name="location" value={form.location} onChange={handleChange} placeholder="Site location" className={inputClass} style={inputStyle} />
            </Field>

            <Field label="Start Date">
              <input type="date" name="startDate" value={form.startDate} onChange={handleChange} className={inputClass} style={inputStyle} />
            </Field>

            <Field label="End Date">
              <input type="date" name="endDate" value={form.endDate} onChange={handleChange} className={inputClass} style={inputStyle} />
            </Field>

            <Field label="Site Manager">
              <select name="manager" value={form.manager} onChange={handleManager} className={inputClass} style={inputStyle}>
                <option value="">— None —</option>
                {(options.managers || []).map((m) => (
                  <option key={m._id} value={m._id}>{m.fullName} {m.managerId ? `(${m.managerId})` : ""}</option>
                ))}
              </select>
            </Field>

            <Field label="Budget (₹)">
              <input type="number" min="0" step="0.01" name="budget" value={form.budget} onChange={handleChange} placeholder="0" className={inputClass} style={inputStyle} />
            </Field>

            <Field label="Spent (₹)">
              <input type="number" min="0" step="0.01" name="spent" value={form.spent} onChange={handleChange} placeholder="0" className={inputClass} style={inputStyle} />
            </Field>

            <Field label="Status">
              <select name="status" value={form.status} onChange={handleChange} className={inputClass} style={inputStyle}>
                {(options.statuses || []).map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </Field>

            <div className="md:col-span-2 xl:col-span-3">
              <Field label="Description">
                <textarea name="description" value={form.description} onChange={handleChange} rows={2} placeholder="Scope of work…" className={inputClass} style={inputStyle} />
              </Field>
            </div>
          </div>

          {!editingId && (
            <label className="mt-5 flex items-center gap-2" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "13px" }}>
              <input type="checkbox" name="withDefaultStages" checked={form.withDefaultStages} onChange={handleChange} />
              Create the usual construction stages for this project
            </label>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <button type="submit" disabled={saving} className="flex items-center gap-2 rounded-lg font-bold uppercase transition-all duration-300 hover:bg-[#010D14] hover:text-white disabled:opacity-60" style={{ backgroundColor: GOLD, color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "13px 30px" }}>
              <Plus style={{ width: "1rem", height: "1rem" }} />
              {saving ? "Saving…" : editingId ? "Update Project" : "Save Project"}
            </button>

            <button type="button" onClick={() => { setShowForm(false); resetForm(); }} className="rounded-lg font-bold transition-colors hover:bg-[#E8EAEE]" style={{ backgroundColor: "#FFFFFF", color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "13px 24px" }}>
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="mt-6">
        {loading && <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>}

        {!loading && visible.length === 0 && (
          <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5">
            <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>
              {projects.length === 0 ? "No projects yet. Click Add Project to create the first one." : "No projects match this search or filter."}
            </p>
          </div>
        )}

        {visible.length > 0 && (
          <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-black/5">
            <table className="w-full min-w-[980px] border-collapse">
              <thead>
                <tr style={{ backgroundColor: "#EFF3FA" }}>
                  {["Project", "Client", "Manager", "Dates", "Budget", "Progress", "Status", ""].map((h) => (
                    <th key={h} className="text-left" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "12px", fontWeight: 700, letterSpacing: "1px", padding: "14px 18px", textTransform: "uppercase" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map((p) => {
                  const sc = STATUS_COLOR[p.status] || STATUS_COLOR.Planning;

                  return (
                    <tr key={p._id} className="border-t border-black/5">
                      <td style={{ padding: "14px 18px" }}>
                        <p className="font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "14px" }}>{p.name}</p>
                        <p style={{ color: "#8A94A6", fontSize: "11px" }}>{p.code} {p.location ? `· ${p.location}` : ""}</p>
                      </td>

                      <td style={{ padding: "14px 18px", color: "#333333", fontFamily: "Roboto", fontSize: "13px" }}>{p.client || "—"}</td>
                      <td style={{ padding: "14px 18px", color: "#333333", fontFamily: "Roboto", fontSize: "13px" }}>{p.managerName || "—"}</td>

                      <td style={{ padding: "14px 18px", color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>
                        {prettyDate(p.startDate)}
                        <br />
                        {prettyDate(p.endDate)}
                      </td>

                      <td style={{ padding: "14px 18px", fontFamily: "Roboto", fontSize: "13px" }}>
                        <span style={{ color: NAVY }}>{rupees(p.budget)}</span>
                        <br />
                        <span style={{ color: "#8A94A6", fontSize: "11px" }}>spent {rupees(p.spent)}</span>
                      </td>

                      <td style={{ padding: "14px 18px", minWidth: "150px" }}>
                        <ProgressBar value={p.progress} />
                      </td>

                      <td style={{ padding: "14px 18px" }}>
                        <span className="rounded-full px-3 py-[3px] font-bold" style={{ backgroundColor: sc.bg, color: sc.color, fontSize: "10px" }}>{p.status}</span>
                      </td>

                      <td style={{ padding: "14px 18px" }}>
                        <div className="flex justify-end gap-2">
                          <Link to={`/admin/project-stages?project=${p._id}`} title="Stages" className="grid h-[34px] w-[34px] place-items-center rounded-lg transition-colors hover:bg-[#010D14] hover:text-white" style={{ backgroundColor: "#EFF3FA", color: NAVY }}>
                            <Layers style={{ width: "0.85rem", height: "0.85rem" }} />
                          </Link>

                          <button type="button" onClick={() => startEdit(p)} title="Edit" className="grid h-[34px] w-[34px] place-items-center rounded-lg transition-colors hover:bg-[#010D14] hover:text-white" style={{ backgroundColor: "#EFF3FA", color: NAVY }}>
                            <Pencil style={{ width: "0.85rem", height: "0.85rem" }} />
                          </button>

                          <button type="button" onClick={() => remove(p)} title="Delete" className="grid h-[34px] w-[34px] place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-600 hover:text-white" style={{ backgroundColor: "#FDECEC" }}>
                            <Trash2 style={{ width: "0.85rem", height: "0.85rem" }} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
