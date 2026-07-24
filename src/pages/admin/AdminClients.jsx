import { useEffect, useRef, useState } from "react";
import { Plus, X, Pencil, Trash2, Upload, Link2, Check, Building2 } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

const NAVY = "#010D14";
const GOLD = "#FFB703";

const emptyForm = { title: "", logo: "", website: "", displayOrder: 0, status: "Active" };

const inputClass =
  "w-full rounded-lg border border-black/10 px-3 py-2.5 outline-none transition-colors focus:border-[#FFB703]";
const inputStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "14px" };
const labelStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "13px", fontWeight: 700 };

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

export default function AdminClients() {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [logoMode, setLogoMode] = useState("url");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef(null);

  const load = async () => {
    try {
      const { data } = await api.get("/clients/all");
      setClients(data.clients);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load clients");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    setUploading(true);

    const body = new FormData();
    body.append("image", file);

    try {
      const { data } = await api.post("/upload", body);
      setForm((f) => ({ ...f, logo: data.url }));
    } catch (err) {
      setError(err.response?.data?.message || "Could not upload logo");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const startEdit = (c) => {
    setEditingId(c._id);
    setForm({ title: c.title, logo: c.logo, website: c.website || "", displayOrder: c.displayOrder, status: c.status });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setNotice("");

    if (!form.logo) {
      setError("Please add a logo — paste a URL or upload a file.");
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        await api.put(`/clients/${editingId}`, form);
        setNotice("Client updated");
      } else {
        await api.post("/clients", form);
        setNotice("Client added — it is live on the website now");
      }
      resetForm();
      setShowForm(false);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save client");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (c) => {
    if (!window.confirm(`Delete "${c.title}"?`)) return;
    try {
      await api.delete(`/clients/${c._id}`);
      setNotice("Client deleted");
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete client");
    }
  };

  const activeCount = clients.filter((c) => c.status === "Active").length;

  return (
    <AdminLayout title="Clients">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "15px" }}>
          Logos shown in <strong>Our Clients</strong> on the Home and Clients pages. Showing{" "}
          <strong style={{ color: NAVY }}>{activeCount}</strong> on the website.
        </p>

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
          {showForm ? "Close Form" : "Add Client"}
        </button>
      </div>

      {error && <div className="mb-5 rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>}
      {notice && <div className="mb-5 rounded-xl bg-green-50 p-4 text-green-800 ring-1 ring-green-200">{notice}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-8 rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
          <h2 className="mb-6 flex items-center gap-2 font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "18px" }}>
            <Building2 style={{ width: "1rem", height: "1rem", color: GOLD }} />
            {editingId ? "Edit Client" : "Add Client"}
          </h2>

          {/* Logo — URL or upload */}
          <div className="mb-6">
            <label className="mb-2 block" style={labelStyle}>
              Client Logo <span style={{ color: "#DC2626" }}>*</span>
            </label>

            <div className="mb-3 inline-flex rounded-lg p-1" style={{ backgroundColor: "#EFF3FA" }}>
              {[
                { key: "url", label: "Paste URL", icon: Link2 },
                { key: "upload", label: "Upload File", icon: Upload },
              ].map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setLogoMode(key)}
                  className="flex items-center gap-2 rounded-md transition-colors duration-200"
                  style={{
                    backgroundColor: logoMode === key ? GOLD : "transparent",
                    color: NAVY,
                    fontFamily: "Roboto",
                    fontSize: "13px",
                    fontWeight: logoMode === key ? 700 : 500,
                    padding: "8px 16px",
                  }}
                >
                  <Icon style={{ width: "0.9rem", height: "0.9rem" }} />
                  {label}
                </button>
              ))}
            </div>

            {logoMode === "url" ? (
              <input name="logo" value={form.logo} onChange={handleChange} placeholder="https://…/logo.png" className={inputClass} style={inputStyle} />
            ) : (
              <div>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/png,image/webp,image/jpeg,image/gif"
                  onChange={handleUpload}
                  disabled={uploading}
                  className="w-full cursor-pointer rounded-lg border border-dashed border-black/20 px-4 py-3 file:mr-4 file:cursor-pointer file:rounded-md file:border-0 file:bg-[#010D14] file:px-4 file:py-2 file:text-white"
                  style={inputStyle}
                />
                <p className="mt-2" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>
                  {uploading ? "Uploading…" : "PNG with a transparent background works best · max 5 MB"}
                </p>
              </div>
            )}

            {form.logo && (
              <div className="mt-4 flex items-start gap-4">
                <div className="flex h-[110px] w-[140px] flex-shrink-0 items-center justify-center rounded-lg ring-1 ring-black/10" style={{ backgroundColor: "#FFFFFF", padding: "12px" }}>
                  <img src={form.logo} alt="Preview" className="h-full w-full object-contain" />
                </div>

                <div className="min-w-0">
                  <p style={{ color: NAVY, fontFamily: "Roboto", fontSize: "12px", fontWeight: 700 }}>Card preview (matches the website)</p>
                  <p className="mt-1 break-all" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>{form.logo}</p>
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, logo: "" }))}
                    className="mt-2 flex items-center gap-1 rounded-md px-3 py-1 text-red-600 transition-colors hover:bg-red-600 hover:text-white"
                    style={{ backgroundColor: "#FDECEC", fontFamily: "Roboto", fontSize: "12px" }}
                  >
                    <X style={{ width: "0.8rem", height: "0.8rem" }} />
                    Remove
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            <Field label="Client Name">
              <input name="title" value={form.title} onChange={handleChange} placeholder="KDMC" className={inputClass} style={inputStyle} />
              <p className="mt-1" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "11px" }}>
                Shows under the logo on the Home page. Leave blank to use the file name.
              </p>
            </Field>

            <Field label="Website (optional)">
              <input name="website" value={form.website} onChange={handleChange} placeholder="https://…" className={inputClass} style={inputStyle} />
            </Field>

            <Field label="Display Order">
              <input type="number" name="displayOrder" value={form.displayOrder} onChange={handleChange} className={inputClass} style={inputStyle} />
            </Field>

            <Field label="Status">
              <select name="status" value={form.status} onChange={handleChange} className={inputClass} style={inputStyle}>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </Field>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button type="submit" disabled={saving} className="flex items-center gap-2 rounded-lg font-bold uppercase transition-all duration-300 hover:bg-[#010D14] hover:text-white disabled:opacity-60" style={{ backgroundColor: GOLD, color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "13px 30px" }}>
              <Check style={{ width: "1rem", height: "1rem" }} />
              {saving ? "Saving…" : editingId ? "Update Client" : "Add Client"}
            </button>

            <button type="button" onClick={() => { setShowForm(false); resetForm(); }} className="rounded-lg font-bold transition-colors hover:bg-[#E8EAEE]" style={{ backgroundColor: "#FFFFFF", color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "13px 24px" }}>
              Cancel
            </button>
          </div>

          <p className="mt-4" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>Inactive clients are hidden from the website.</p>
        </form>
      )}

      {loading && <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>}

      {!loading && clients.length === 0 && (
        <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5">
          <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>No clients yet. Click Add Client to create one.</p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-5">
        {clients.map((c) => (
          <div key={c._id} className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5" style={{ borderLeft: `4px solid ${c.status === "Active" ? GOLD : "#E8EAEE"}` }}>
            <div className="flex h-[110px] items-center justify-center" style={{ backgroundColor: "#FFFFFF", padding: "12px" }}>
              <img src={c.logo} alt={c.title} className="h-full w-full object-contain" />
            </div>

            <div className="border-t border-black/5 p-4">
              <p className="truncate font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "14px" }} title={c.title}>{c.title}</p>

              <div className="mt-2 flex flex-wrap gap-1">
                <span className="rounded-full px-2 py-[2px] font-bold" style={{ backgroundColor: c.status === "Active" ? "#C7F0DB" : "#FDECEC", color: NAVY, fontSize: "10px" }}>{c.status}</span>
                <span className="rounded-full px-2 py-[2px]" style={{ backgroundColor: "#EFF3FA", color: NAVY, fontSize: "10px" }}>#{c.displayOrder}</span>
              </div>

              <div className="mt-3 flex gap-2">
                <button type="button" onClick={() => startEdit(c)} className="flex flex-1 items-center justify-center gap-1 rounded-lg py-2 font-bold transition-colors hover:bg-[#010D14] hover:text-white" style={{ backgroundColor: "#EFF3FA", color: NAVY, fontFamily: "Roboto", fontSize: "12px" }}>
                  <Pencil style={{ width: "0.8rem", height: "0.8rem" }} />
                  Edit
                </button>

                <button type="button" onClick={() => remove(c)} title="Delete client" className="grid h-[32px] w-[36px] place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-600 hover:text-white" style={{ backgroundColor: "#FDECEC" }}>
                  <Trash2 style={{ width: "0.8rem", height: "0.8rem" }} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
