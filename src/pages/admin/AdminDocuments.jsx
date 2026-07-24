import { useEffect, useRef, useState } from "react";
import { FileText, FolderOpen, TriangleAlert, CircleX, Search, Plus, X, Pencil, Trash2, Download, Upload } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

const NAVY = "#010D14";
const GOLD = "#FFB703";

const todayString = () => new Date().toISOString().slice(0, 10);

const emptyForm = {
  title: "",
  category: "Other",
  file: "",
  fileName: "",
  fileType: "",
  fileSize: 0,
  linkedTo: "General",
  linkedName: "",
  expiryDate: "",
  notes: "",
};

const inputClass =
  "w-full rounded-lg border border-black/10 px-3 py-2.5 outline-none transition-colors focus:border-[#FFB703]";
const inputStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "14px" };
const labelStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "13px", fontWeight: 700 };

const readableSize = (bytes) => {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const prettyDate = (d) =>
  d ? new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }) : "";

// Colour the file chip by type
const typeBadge = (fileType = "", fileName = "") => {
  const ext = (fileName.split(".").pop() || "").toLowerCase();
  if (fileType.includes("pdf") || ext === "pdf") return { label: "PDF", bg: "#FEE2E2", color: "#991B1B" };
  if (fileType.includes("word") || ["doc", "docx"].includes(ext)) return { label: "DOC", bg: "#DBEAFE", color: "#1E40AF" };
  if (fileType.includes("sheet") || fileType.includes("excel") || ["xls", "xlsx", "csv"].includes(ext)) return { label: "XLS", bg: "#DCFCE7", color: "#166534" };
  if (fileType.startsWith("image/")) return { label: "IMG", bg: "#F3E8FF", color: "#6B21A8" };
  return { label: "FILE", bg: "#EFF3FA", color: "#5A6472" };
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

export default function AdminDocuments() {
  const [documents, setDocuments] = useState([]);
  const [stats, setStats] = useState({});
  const [options, setOptions] = useState({ categories: [], links: [] });
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef(null);

  const load = async () => {
    try {
      const { data } = await api.get("/documents");
      setDocuments(data.documents);
      setStats(data.stats);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load documents");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    api.get("/documents/options").then(({ data }) => setOptions(data)).catch(() => {});
  }, []);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    setUploading(true);

    const body = new FormData();
    body.append("file", file);

    try {
      const { data } = await api.post("/upload/document", body);
      setForm((f) => ({
        ...f,
        file: data.url,
        fileName: data.fileName,
        fileType: data.fileType,
        fileSize: data.fileSize,
        title: f.title || data.fileName.replace(/\.[^.]+$/, ""),
      }));
    } catch (err) {
      setError(err.response?.data?.message || "Could not upload the file");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const startEdit = (d) => {
    setEditingId(d._id);
    setForm({
      title: d.title,
      category: d.category,
      file: d.file,
      fileName: d.fileName || "",
      fileType: d.fileType || "",
      fileSize: d.fileSize || 0,
      linkedTo: d.linkedTo,
      linkedName: d.linkedName || "",
      expiryDate: d.expiryDate || "",
      notes: d.notes || "",
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setNotice("");

    if (!form.file) {
      setError("Please upload a file first.");
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        await api.put(`/documents/${editingId}`, form);
        setNotice("Document updated");
      } else {
        await api.post("/documents", form);
        setNotice("Document saved");
      }
      resetForm();
      setShowForm(false);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save the document");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (d) => {
    if (!window.confirm(`Delete "${d.title}"?`)) return;
    try {
      await api.delete(`/documents/${d._id}`);
      setNotice("Document deleted");
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete the document");
    }
  };

  const expiryState = (d) => {
    if (!d.expiryDate) return null;
    const today = todayString();
    if (d.expiryDate < today) return { text: "Expired", bg: "#FEE2E2", color: "#991B1B" };

    const soon = new Date();
    soon.setDate(soon.getDate() + 30);
    if (d.expiryDate <= soon.toISOString().slice(0, 10)) return { text: `Expires ${prettyDate(d.expiryDate)}`, bg: "#FEF3C7", color: "#92400E" };

    return { text: `Valid till ${prettyDate(d.expiryDate)}`, bg: "#DCFCE7", color: "#166534" };
  };

  const visible = documents
    .filter((d) => (categoryFilter === "All" ? true : d.category === categoryFilter))
    .filter((d) =>
      search.trim() ? [d.title, d.linkedName, d.fileName].join(" ").toLowerCase().includes(search.trim().toLowerCase()) : true
    );

  return (
    <AdminLayout title="Document Management">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard icon={FileText} value={stats.totalDocuments ?? 0} label="Total Documents" bar="#3B82F6" iconBg="#DBEAFE" iconColor="#3B82F6" />
        <StatCard icon={FolderOpen} value={stats.categories ?? 0} label="Categories Used" bar="#A855F7" iconBg="#F3E8FF" iconColor="#A855F7" />
        <StatCard icon={TriangleAlert} value={stats.expiringSoon ?? 0} label="Expiring in 30 Days" bar="#F59E0B" iconBg="#FEF3C7" iconColor="#F59E0B" />
        <StatCard icon={CircleX} value={stats.expired ?? 0} label="Expired" bar="#EF4444" iconBg="#FEE2E2" iconColor="#EF4444" />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[240px] flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" style={{ width: "1rem", height: "1rem", color: "#8A94A6" }} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search documents…" className="w-full rounded-full border border-black/10 bg-white py-3 pl-11 pr-4 outline-none transition-colors focus:border-[#FFB703]" style={inputStyle} />
        </div>

        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="rounded-lg border border-black/10 bg-white px-4 py-3 outline-none focus:border-[#FFB703]" style={inputStyle}>
          <option value="All">All Categories</option>
          {options.categories.map((c) => (
            <option key={c} value={c}>{c}</option>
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
          {showForm ? "Close Form" : "Upload Document"}
        </button>
      </div>

      {error && <div className="mt-5 rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>}
      {notice && <div className="mt-5 rounded-xl bg-green-50 p-4 text-green-800 ring-1 ring-green-200">{notice}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="mt-6 rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
          <h2 className="mb-6 flex items-center gap-2 font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "18px" }}>
            <FileText style={{ width: "1rem", height: "1rem", color: GOLD }} />
            {editingId ? "Edit Document" : "Upload Document"}
          </h2>

          <div className="mb-6">
            <label className="mb-2 block" style={labelStyle}>
              File <span style={{ color: "#DC2626" }}>*</span>
            </label>

            <input
              ref={fileRef}
              type="file"
              accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.txt,image/*"
              onChange={handleUpload}
              disabled={uploading}
              className="w-full cursor-pointer rounded-lg border border-dashed border-black/20 px-4 py-3 file:mr-4 file:cursor-pointer file:rounded-md file:border-0 file:bg-[#010D14] file:px-4 file:py-2 file:text-white"
              style={inputStyle}
            />
            <p className="mt-2" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>
              {uploading ? "Uploading…" : "PDF, Word, Excel, CSV, TXT or an image · max 15 MB"}
            </p>

            {form.file && (
              <div className="mt-3 flex flex-wrap items-center gap-3 rounded-lg p-3" style={{ backgroundColor: "#EFF3FA" }}>
                {(() => {
                  const b = typeBadge(form.fileType, form.fileName);
                  return <span className="rounded-md px-2 py-1 font-bold" style={{ backgroundColor: b.bg, color: b.color, fontSize: "11px" }}>{b.label}</span>;
                })()}
                <span className="min-w-0 flex-1 truncate" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "13px" }}>{form.fileName || form.file}</span>
                <span style={{ color: "#8A94A6", fontSize: "12px" }}>{readableSize(form.fileSize)}</span>
                <a href={form.file} target="_blank" rel="noopener noreferrer" className="rounded-md px-3 py-1 font-bold" style={{ backgroundColor: "#FFFFFF", color: NAVY, fontSize: "12px" }}>Open</a>
                <button type="button" onClick={() => setForm((f) => ({ ...f, file: "", fileName: "", fileType: "", fileSize: 0 }))} className="grid h-[28px] w-[28px] place-items-center rounded-md text-red-600" style={{ backgroundColor: "#FDECEC" }}>
                  <X style={{ width: "0.8rem", height: "0.8rem" }} />
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            <Field label="Title" required>
              <input name="title" value={form.title} onChange={handleChange} required placeholder="e.g. UMC Tender 2026" className={inputClass} style={inputStyle} />
            </Field>

            <Field label="Category">
              <select name="category" value={form.category} onChange={handleChange} className={inputClass} style={inputStyle}>
                {options.categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </Field>

            <Field label="Belongs To">
              <select name="linkedTo" value={form.linkedTo} onChange={handleChange} className={inputClass} style={inputStyle}>
                {options.links.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </Field>

            {form.linkedTo !== "General" && (
              <Field label={`${form.linkedTo} Name`}>
                <input name="linkedName" value={form.linkedName} onChange={handleChange} placeholder={`Which ${form.linkedTo.toLowerCase()}?`} className={inputClass} style={inputStyle} />
              </Field>
            )}

            <Field label="Expiry Date (optional)">
              <input type="date" name="expiryDate" value={form.expiryDate} onChange={handleChange} className={inputClass} style={inputStyle} />
              <p className="mt-1" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "11px" }}>
                For licences and insurance — you get an alert 30 days before.
              </p>
            </Field>

            <div className="md:col-span-2 xl:col-span-3">
              <Field label="Notes">
                <textarea name="notes" value={form.notes} onChange={handleChange} rows={2} placeholder="Any remarks…" className={inputClass} style={inputStyle} />
              </Field>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button type="submit" disabled={saving || uploading} className="flex items-center gap-2 rounded-lg font-bold uppercase transition-all duration-300 hover:bg-[#010D14] hover:text-white disabled:opacity-60" style={{ backgroundColor: GOLD, color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "13px 30px" }}>
              <Upload style={{ width: "1rem", height: "1rem" }} />
              {saving ? "Saving…" : editingId ? "Update Document" : "Save Document"}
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
              {documents.length === 0 ? "No documents yet. Click Upload Document to add the first one." : "No documents match this search or filter."}
            </p>
          </div>
        )}

        {visible.length > 0 && (
          <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-black/5">
            <table className="w-full min-w-[900px] border-collapse">
              <thead>
                <tr style={{ backgroundColor: "#EFF3FA" }}>
                  {["Document", "Category", "Belongs To", "Expiry", "Uploaded", ""].map((h) => (
                    <th key={h} className="text-left" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "12px", fontWeight: 700, letterSpacing: "1px", padding: "14px 18px", textTransform: "uppercase" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map((d) => {
                  const b = typeBadge(d.fileType, d.fileName);
                  const exp = expiryState(d);

                  return (
                    <tr key={d._id} className="border-t border-black/5">
                      <td style={{ padding: "14px 18px" }}>
                        <div className="flex items-center gap-3">
                          <span className="rounded-md px-2 py-1 font-bold" style={{ backgroundColor: b.bg, color: b.color, fontSize: "10px" }}>{b.label}</span>
                          <div className="min-w-0">
                            <p className="font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "14px" }}>{d.title}</p>
                            <p className="truncate" style={{ color: "#8A94A6", fontSize: "11px" }}>
                              {d.fileName} {d.fileSize ? `· ${readableSize(d.fileSize)}` : ""}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td style={{ padding: "14px 18px", color: "#333333", fontFamily: "Roboto", fontSize: "13px" }}>{d.category}</td>

                      <td style={{ padding: "14px 18px", fontFamily: "Roboto", fontSize: "13px" }}>
                        <span style={{ color: NAVY }}>{d.linkedTo}</span>
                        {d.linkedName && (
                          <>
                            <br />
                            <span style={{ color: "#8A94A6", fontSize: "11px" }}>{d.linkedName}</span>
                          </>
                        )}
                      </td>

                      <td style={{ padding: "14px 18px" }}>
                        {exp ? (
                          <span className="rounded-full px-3 py-[3px] font-bold" style={{ backgroundColor: exp.bg, color: exp.color, fontSize: "10px" }}>{exp.text}</span>
                        ) : (
                          <span style={{ color: "#C9CFD8", fontSize: "12px" }}>—</span>
                        )}
                      </td>

                      <td style={{ padding: "14px 18px", color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>
                        {new Date(d.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                      </td>

                      <td style={{ padding: "14px 18px" }}>
                        <div className="flex justify-end gap-2">
                          <a href={d.file} target="_blank" rel="noopener noreferrer" title="Open / download" className="grid h-[34px] w-[34px] place-items-center rounded-lg transition-colors hover:bg-[#010D14] hover:text-white" style={{ backgroundColor: "#EFF3FA", color: NAVY }}>
                            <Download style={{ width: "0.85rem", height: "0.85rem" }} />
                          </a>

                          <button type="button" onClick={() => startEdit(d)} title="Edit" className="grid h-[34px] w-[34px] place-items-center rounded-lg transition-colors hover:bg-[#010D14] hover:text-white" style={{ backgroundColor: "#EFF3FA", color: NAVY }}>
                            <Pencil style={{ width: "0.85rem", height: "0.85rem" }} />
                          </button>

                          <button type="button" onClick={() => remove(d)} title="Delete" className="grid h-[34px] w-[34px] place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-600 hover:text-white" style={{ backgroundColor: "#FDECEC" }}>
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
