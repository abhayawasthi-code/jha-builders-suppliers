import { useEffect, useState } from "react";
import { Layers, CircleCheck, Hammer, PauseCircle, Plus, X, Pencil, Trash2 } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";
import { ProgressBar } from "./AdminManagedProjects";

const NAVY = "#010D14";
const GOLD = "#FFB703";

const emptyForm = {
  name: "",
  order: "",
  startDate: "",
  endDate: "",
  status: "Not Started",
  progress: 0,
  weight: 1,
  notes: "",
};

const inputClass =
  "w-full rounded-lg border border-black/10 px-3 py-2.5 outline-none transition-colors focus:border-[#FFB703]";
const inputStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "14px" };
const labelStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "13px", fontWeight: 700 };

const prettyDate = (d) =>
  d ? new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }) : "—";

const STAGE_COLOR = {
  "Not Started": { bg: "#EFF3FA", color: "#5A6472" },
  "In Progress": { bg: "#DBEAFE", color: "#1E40AF" },
  Completed: { bg: "#DCFCE7", color: "#166534" },
  "On Hold": { bg: "#FEF3C7", color: "#92400E" },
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

export default function AdminProjectStages() {
  const [projects, setProjects] = useState([]);
  const [projectId, setProjectId] = useState("");
  const [stages, setStages] = useState([]);
  const [options, setOptions] = useState({ stageStatuses: [], defaultStages: [] });
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api
      .get("/managed-projects")
      .then(({ data }) => {
        setProjects(data.projects);
        const fromUrl = new URLSearchParams(window.location.search).get("project");
        setProjectId(fromUrl || data.projects[0]?._id || "");
      })
      .catch((err) => setError(err.response?.data?.message || "Could not load projects"))
      .finally(() => setLoading(false));

    api.get("/managed-projects/options").then(({ data }) => setOptions(data)).catch(() => {});
  }, []);

  const loadStages = async (id) => {
    if (!id) {
      setStages([]);
      return;
    }
    try {
      const { data } = await api.get(`/managed-projects/${id}/stages`);
      setStages(data.stages);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load stages");
    }
  };

  useEffect(() => {
    loadStages(projectId);
  }, [projectId]);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const startEdit = (s) => {
    setEditingId(s._id);
    setForm({
      name: s.name,
      order: s.order ?? "",
      startDate: s.startDate || "",
      endDate: s.endDate || "",
      status: s.status,
      progress: s.progress ?? 0,
      weight: s.weight ?? 1,
      notes: s.notes || "",
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setNotice("");

    if (!projectId) {
      setError("Pick a project first.");
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        await api.put(`/managed-projects/stages/${editingId}`, form);
        setNotice("Stage updated");
      } else {
        await api.post(`/managed-projects/${projectId}/stages`, form);
        setNotice("Stage added");
      }
      resetForm();
      setShowForm(false);
      await loadStages(projectId);
    } catch (err) {
      setError(err.response?.data?.message || "Could not save the stage");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (s) => {
    if (!window.confirm(`Delete stage "${s.name}"?`)) return;
    try {
      await api.delete(`/managed-projects/stages/${s._id}`);
      setNotice("Stage deleted");
      await loadStages(projectId);
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete the stage");
    }
  };

  const addDefaults = async () => {
    if (!projectId) return;
    if (!window.confirm("Add the usual construction stages to this project?")) return;

    setSaving(true);
    try {
      for (let i = 0; i < (options.defaultStages || []).length; i += 1) {
        await api.post(`/managed-projects/${projectId}/stages`, { name: options.defaultStages[i], order: i + 1 });
      }
      setNotice("Default stages added");
      await loadStages(projectId);
    } catch (err) {
      setError(err.response?.data?.message || "Could not add the default stages");
    } finally {
      setSaving(false);
    }
  };

  const project = projects.find((p) => p._id === projectId);
  const done = stages.filter((s) => s.status === "Completed").length;
  const running = stages.filter((s) => s.status === "In Progress").length;
  const held = stages.filter((s) => s.status === "On Hold").length;

  return (
    <AdminLayout title="Project Stages">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard icon={Layers} value={stages.length} label="Total Stages" bar="#3B82F6" iconBg="#DBEAFE" iconColor="#3B82F6" />
        <StatCard icon={Hammer} value={running} label="In Progress" bar="#A855F7" iconBg="#F3E8FF" iconColor="#A855F7" />
        <StatCard icon={CircleCheck} value={done} label="Completed" bar="#16A34A" iconBg="#DCFCE7" iconColor="#16A34A" />
        <StatCard icon={PauseCircle} value={held} label="On Hold" bar="#F59E0B" iconBg="#FEF3C7" iconColor="#F59E0B" />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <select value={projectId} onChange={(e) => setProjectId(e.target.value)} className="min-w-[240px] flex-1 rounded-lg border border-black/10 bg-white px-4 py-3 outline-none focus:border-[#FFB703]" style={inputStyle}>
          <option value="">— Select a project —</option>
          {projects.map((p) => (
            <option key={p._id} value={p._id}>{p.code ? `${p.code} · ` : ""}{p.name}</option>
          ))}
        </select>

        <button type="button" onClick={addDefaults} disabled={!projectId || saving} className="rounded-lg font-bold transition-colors hover:bg-[#E8EAEE] disabled:opacity-60" style={{ backgroundColor: "#FFFFFF", color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "12px 20px" }}>
          Add Default Stages
        </button>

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
          disabled={!projectId}
          className="flex items-center gap-2 rounded-lg font-bold uppercase transition-all duration-300 hover:bg-[#010D14] hover:text-white disabled:opacity-60"
          style={{ backgroundColor: showForm ? "#E8EAEE" : GOLD, color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "12px 24px" }}
        >
          {showForm ? <X style={{ width: "1rem", height: "1rem" }} /> : <Plus style={{ width: "1rem", height: "1rem" }} />}
          {showForm ? "Close Form" : "Add Stage"}
        </button>
      </div>

      {project && (
        <div className="mt-4 rounded-xl bg-white p-4 shadow-sm ring-1 ring-black/5">
          <p className="mb-2 font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "14px" }}>
            {project.name} — overall progress
          </p>
          <ProgressBar value={project.progress} height={10} />
        </div>
      )}

      {error && <div className="mt-5 rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>}
      {notice && <div className="mt-5 rounded-xl bg-green-50 p-4 text-green-800 ring-1 ring-green-200">{notice}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="mt-6 rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
          <h2 className="mb-6 flex items-center gap-2 font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "18px" }}>
            <Layers style={{ width: "1rem", height: "1rem", color: GOLD }} />
            {editingId ? "Edit Stage" : "Add Stage"}
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            <Field label="Stage Name" required>
              <input name="name" value={form.name} onChange={handleChange} required list="default-stages" placeholder="e.g. Foundation" className={inputClass} style={inputStyle} />
              <datalist id="default-stages">
                {(options.defaultStages || []).map((s) => (
                  <option key={s} value={s} />
                ))}
              </datalist>
            </Field>

            <Field label="Order">
              <input type="number" min="0" name="order" value={form.order} onChange={handleChange} placeholder="Auto" className={inputClass} style={inputStyle} />
            </Field>

            <Field label="Weight">
              <input type="number" min="1" name="weight" value={form.weight} onChange={handleChange} className={inputClass} style={inputStyle} />
              <p className="mt-1" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "11px" }}>
                How much this stage counts toward the project total.
              </p>
            </Field>

            <Field label="Start Date">
              <input type="date" name="startDate" value={form.startDate} onChange={handleChange} className={inputClass} style={inputStyle} />
            </Field>

            <Field label="End Date">
              <input type="date" name="endDate" value={form.endDate} onChange={handleChange} className={inputClass} style={inputStyle} />
            </Field>

            <Field label="Status">
              <select name="status" value={form.status} onChange={handleChange} className={inputClass} style={inputStyle}>
                {(options.stageStatuses || []).map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </Field>

            <Field label={`Progress — ${form.progress}%`}>
              <input type="range" min="0" max="100" step="5" name="progress" value={form.progress} onChange={handleChange} className="w-full" />
              <p className="mt-1" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "11px" }}>
                Completed forces 100%, Not Started forces 0%.
              </p>
            </Field>

            <div className="md:col-span-2 xl:col-span-3">
              <Field label="Notes">
                <textarea name="notes" value={form.notes} onChange={handleChange} rows={2} placeholder="Any remarks…" className={inputClass} style={inputStyle} />
              </Field>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button type="submit" disabled={saving} className="flex items-center gap-2 rounded-lg font-bold uppercase transition-all duration-300 hover:bg-[#010D14] hover:text-white disabled:opacity-60" style={{ backgroundColor: GOLD, color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "13px 30px" }}>
              <Plus style={{ width: "1rem", height: "1rem" }} />
              {saving ? "Saving…" : editingId ? "Update Stage" : "Save Stage"}
            </button>

            <button type="button" onClick={() => { setShowForm(false); resetForm(); }} className="rounded-lg font-bold transition-colors hover:bg-[#E8EAEE]" style={{ backgroundColor: "#FFFFFF", color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "13px 24px" }}>
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="mt-6">
        {loading && <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>}

        {!loading && stages.length === 0 && (
          <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5">
            <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>
              {projectId ? "No stages yet. Click Add Stage, or add the default set." : "Pick a project to see its stages."}
            </p>
          </div>
        )}

        {stages.length > 0 && (
          <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-black/5">
            <table className="w-full min-w-[900px] border-collapse">
              <thead>
                <tr style={{ backgroundColor: "#EFF3FA" }}>
                  {["#", "Stage", "Dates", "Weight", "Progress", "Status", ""].map((h) => (
                    <th key={h} className="text-left" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "12px", fontWeight: 700, letterSpacing: "1px", padding: "14px 18px", textTransform: "uppercase" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {stages.map((s) => {
                  const sc = STAGE_COLOR[s.status] || STAGE_COLOR["Not Started"];

                  return (
                    <tr key={s._id} className="border-t border-black/5">
                      <td style={{ padding: "14px 18px", color: "#8A94A6", fontFamily: "Roboto", fontSize: "13px" }}>{s.order}</td>

                      <td style={{ padding: "14px 18px" }}>
                        <p className="font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "14px" }}>{s.name}</p>
                        {s.notes && <p style={{ color: "#8A94A6", fontSize: "11px" }}>{s.notes}</p>}
                      </td>

                      <td style={{ padding: "14px 18px", color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>
                        {prettyDate(s.startDate)}
                        <br />
                        {prettyDate(s.endDate)}
                      </td>

                      <td style={{ padding: "14px 18px", color: NAVY, fontFamily: "Roboto", fontSize: "13px" }}>{s.weight}</td>

                      <td style={{ padding: "14px 18px", minWidth: "160px" }}>
                        <ProgressBar value={s.progress} />
                      </td>

                      <td style={{ padding: "14px 18px" }}>
                        <span className="rounded-full px-3 py-[3px] font-bold" style={{ backgroundColor: sc.bg, color: sc.color, fontSize: "10px" }}>{s.status}</span>
                      </td>

                      <td style={{ padding: "14px 18px" }}>
                        <div className="flex justify-end gap-2">
                          <button type="button" onClick={() => startEdit(s)} title="Edit" className="grid h-[34px] w-[34px] place-items-center rounded-lg transition-colors hover:bg-[#010D14] hover:text-white" style={{ backgroundColor: "#EFF3FA", color: NAVY }}>
                            <Pencil style={{ width: "0.85rem", height: "0.85rem" }} />
                          </button>

                          <button type="button" onClick={() => remove(s)} title="Delete" className="grid h-[34px] w-[34px] place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-600 hover:text-white" style={{ backgroundColor: "#FDECEC" }}>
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
