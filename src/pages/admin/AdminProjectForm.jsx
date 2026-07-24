import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Upload, Link2, X } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

const NAVY = "#010D14";
const GOLD = "#FFB703";

const emptyForm = {
  title: "",
  image: "",
  overlayText: "",
  type: "Completed",
  category: "",
  displayOrder: 0,
  status: "Active",
};

const labelStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "12px", letterSpacing: "1px" };
const inputClass =
  "w-full rounded-lg border border-black/10 px-4 py-3 outline-none transition-colors focus:border-[#FFB703]";
const inputStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "15px" };

function Field({ label, hint, children }) {
  return (
    <div>
      <label className="mb-2 block font-bold uppercase" style={labelStyle}>
        {label}
        {hint && <span className="ml-2 font-normal normal-case" style={{ color: "#8A94A6", letterSpacing: 0 }}>{hint}</span>}
      </label>
      {children}
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
      <h2 className="mb-6 font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "18px" }}>
        {title}
        <span className="mt-3 block rounded-full" style={{ width: "45px", height: "3px", backgroundColor: GOLD }} />
      </h2>
      {children}
    </div>
  );
}

export default function AdminProjectForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [options, setOptions] = useState({ types: [], categories: {} });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(isEdit);
  const [imageMode, setImageMode] = useState("url");
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef(null);

  useEffect(() => {
    api
      .get("/projects/options")
      .then(({ data }) => setOptions(data))
      .catch((err) => setError(err.response?.data?.message || "Could not load project options"));
  }, []);

  useEffect(() => {
    if (!isEdit) return;

    api
      .get("/projects/all")
      .then(({ data }) => {
        const p = (data.projects || []).find((x) => x._id === id);
        if (!p) {
          setError("Project not found");
          return;
        }
        setForm({ ...emptyForm, ...p });
      })
      .catch((err) => setError(err.response?.data?.message || "Could not load project"))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const categoriesForType = (options.categories || {})[form.type] || [];

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Switching the type invalidates a category from the old one
    if (name === "type") {
      const stillValid = ((options.categories || {})[value] || []).includes(form.category);
      setForm((f) => ({ ...f, type: value, category: stillValid ? f.category : "" }));
      return;
    }

    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    setUploading(true);

    const body = new FormData();
    body.append("image", file);

    try {
      const { data } = await api.post("/upload", body);
      setForm((f) => ({ ...f, image: data.url }));
    } catch (err) {
      setError(err.response?.data?.message || "Could not upload image");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.image) {
      setError("Please add a project image — paste a URL or upload a file.");
      return;
    }

    setSaving(true);
    try {
      if (isEdit) await api.put(`/projects/${id}`, form);
      else await api.post("/projects", form);
      navigate("/admin/projects");
    } catch (err) {
      setError(err.response?.data?.message || "Could not save the project");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout title={isEdit ? "Edit Project" : "Add Project"}>
      {loading ? (
        <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {error && <div className="rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>}

          <Card title="Project Image">
            <div className="mb-3 inline-flex rounded-lg p-1" style={{ backgroundColor: "#EFF3FA" }}>
              {[
                { key: "url", label: "Paste URL", icon: Link2 },
                { key: "upload", label: "Upload File", icon: Upload },
              ].map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setImageMode(key)}
                  className="flex items-center gap-2 rounded-md transition-colors duration-200"
                  style={{
                    backgroundColor: imageMode === key ? GOLD : "transparent",
                    color: NAVY,
                    fontFamily: "Roboto",
                    fontSize: "13px",
                    fontWeight: imageMode === key ? 700 : 500,
                    padding: "8px 16px",
                  }}
                >
                  <Icon style={{ width: "0.9rem", height: "0.9rem" }} />
                  {label}
                </button>
              ))}
            </div>

            {imageMode === "url" ? (
              <input name="image" value={form.image} onChange={handleChange} placeholder="https://…/project.jpg" className={inputClass} style={inputStyle} />
            ) : (
              <div>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleUpload}
                  disabled={uploading}
                  className="w-full cursor-pointer rounded-lg border border-dashed border-black/20 px-4 py-3 file:mr-4 file:cursor-pointer file:rounded-md file:border-0 file:bg-[#010D14] file:px-4 file:py-2 file:text-white"
                  style={inputStyle}
                />
                <p className="mt-2" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>
                  {uploading ? "Uploading…" : "JPG, PNG, WEBP or GIF · max 5 MB"}
                </p>
              </div>
            )}

            {form.image && (
              <div className="mt-4 flex items-start gap-4">
                <img src={form.image} alt="Preview" className="h-[110px] w-[160px] rounded-lg object-cover ring-1 ring-black/10" />
                <div className="min-w-0">
                  <p className="break-all" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>{form.image}</p>
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, image: "" }))}
                    className="mt-2 flex items-center gap-1 rounded-md px-3 py-1 text-red-600 transition-colors hover:bg-red-600 hover:text-white"
                    style={{ backgroundColor: "#FDECEC", fontFamily: "Roboto", fontSize: "12px" }}
                  >
                    <X style={{ width: "0.8rem", height: "0.8rem" }} />
                    Remove
                  </button>
                </div>
              </div>
            )}
          </Card>

          <Card title="Project Details">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field label="Project Title">
                <input name="title" value={form.title} onChange={handleChange} required placeholder="Bio-Mining at Kalyan" className={inputClass} style={inputStyle} />
              </Field>

              <Field label="Overlay Text" hint="shown on hover">
                <input name="overlayText" value={form.overlayText} onChange={handleChange} placeholder="Kalyan Dombivli Municipal Corporation" className={inputClass} style={inputStyle} />
              </Field>

              <Field label="Project Type">
                <select name="type" value={form.type} onChange={handleChange} required className={inputClass} style={inputStyle}>
                  {(options.types || []).map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </Field>

              <Field label="Category" hint={`${categoriesForType.length} available`}>
                <select name="category" value={form.category} onChange={handleChange} required className={inputClass} style={inputStyle}>
                  <option value="">— Select category —</option>
                  {categoriesForType.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </Field>
            </div>
          </Card>

          <Card title="Display Settings">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field label="Display Order" hint="lower shows first">
                <input type="number" name="displayOrder" value={form.displayOrder} onChange={handleChange} className={inputClass} style={inputStyle} />
              </Field>

              <Field label="Status">
                <select name="status" value={form.status} onChange={handleChange} className={inputClass} style={inputStyle}>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </Field>
            </div>

            <p className="mt-4" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "13px" }}>
              Inactive projects are hidden from the website project pages.
            </p>
          </Card>

          <div className="flex flex-wrap gap-3">
            <button type="submit" disabled={saving || uploading} className="rounded-lg font-bold uppercase transition-all duration-300 hover:bg-[#010D14] hover:text-white disabled:cursor-not-allowed disabled:opacity-60" style={{ backgroundColor: GOLD, color: NAVY, fontFamily: "Roboto", fontSize: "15px", padding: "14px 40px" }}>
              {saving ? "Saving…" : isEdit ? "Update Project" : "Add Project"}
            </button>

            <button type="button" onClick={() => navigate("/admin/projects")} className="rounded-lg font-bold uppercase transition-colors hover:bg-[#E8EAEE]" style={{ backgroundColor: "#FFFFFF", color: NAVY, fontFamily: "Roboto", fontSize: "15px", padding: "14px 40px" }}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </AdminLayout>
  );
}
