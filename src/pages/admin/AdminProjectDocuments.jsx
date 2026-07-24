import { useEffect, useState } from "react";
import { FileText, FolderOpen, TriangleAlert, Building2, Search, Download } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

const NAVY = "#010D14";

const todayString = () => new Date().toISOString().slice(0, 10);

const inputStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "14px" };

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

export default function AdminProjectDocuments() {
  const [documents, setDocuments] = useState([]);
  const [options, setOptions] = useState({ categories: [], links: [] });
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [projectFilter, setProjectFilter] = useState("All");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const { data } = await api.get("/documents");
      // This page only cares about paperwork filed against a project
      setDocuments(data.documents.filter((d) => d.linkedTo === "Project"));
    } catch (err) {
      setError(err.response?.data?.message || "Could not load documents");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    api.get("/documents/options").then(({ data }) => setOptions(data)).catch(() => {});
    api.get("/managed-projects").then(({ data }) => setProjects(data.projects)).catch(() => {});
  }, []);

  const expiryState = (d) => {
    if (!d.expiryDate) return null;
    const today = todayString();
    if (d.expiryDate < today) return { text: "Expired", bg: "#FEE2E2", color: "#991B1B" };

    const soon = new Date();
    soon.setDate(soon.getDate() + 30);
    if (d.expiryDate <= soon.toISOString().slice(0, 10)) return { text: `Expires ${prettyDate(d.expiryDate)}`, bg: "#FEF3C7", color: "#92400E" };

    return { text: `Valid till ${prettyDate(d.expiryDate)}`, bg: "#DCFCE7", color: "#166534" };
  };

  const today = todayString();
  const expired = documents.filter((d) => d.expiryDate && d.expiryDate < today).length;
  const linkedProjects = new Set(documents.map((d) => d.linkedName).filter(Boolean)).size;
  const categoriesUsed = new Set(documents.map((d) => d.category).filter(Boolean)).size;

  const visible = documents
    .filter((d) => (categoryFilter === "All" ? true : d.category === categoryFilter))
    .filter((d) => (projectFilter === "All" ? true : d.linkedName === projectFilter))
    .filter((d) =>
      search.trim() ? [d.title, d.linkedName, d.fileName].join(" ").toLowerCase().includes(search.trim().toLowerCase()) : true
    );

  return (
    <AdminLayout title="Project Documents">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard icon={FileText} value={documents.length} label="Project Documents" bar="#3B82F6" iconBg="#DBEAFE" iconColor="#3B82F6" />
        <StatCard icon={Building2} value={linkedProjects} label="Projects Covered" bar="#A855F7" iconBg="#F3E8FF" iconColor="#A855F7" />
        <StatCard icon={FolderOpen} value={categoriesUsed} label="Categories Used" bar="#16A34A" iconBg="#DCFCE7" iconColor="#16A34A" />
        <StatCard icon={TriangleAlert} value={expired} label="Expired" bar="#EF4444" iconBg="#FEE2E2" iconColor="#EF4444" />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[240px] flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" style={{ width: "1rem", height: "1rem", color: "#8A94A6" }} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search project documents…" className="w-full rounded-full border border-black/10 bg-white py-3 pl-11 pr-4 outline-none transition-colors focus:border-[#FFB703]" style={inputStyle} />
        </div>

        <select value={projectFilter} onChange={(e) => setProjectFilter(e.target.value)} className="rounded-lg border border-black/10 bg-white px-4 py-3 outline-none focus:border-[#FFB703]" style={inputStyle}>
          <option value="All">All Projects</option>
          {projects.map((p) => (
            <option key={p._id} value={p.name}>{p.name}</option>
          ))}
        </select>

        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="rounded-lg border border-black/10 bg-white px-4 py-3 outline-none focus:border-[#FFB703]" style={inputStyle}>
          <option value="All">All Categories</option>
          {(options.categories || []).map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {error && <div className="mt-5 rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>}

      <p className="mt-4" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>
        Uploads happen on the Document Management page — set “Belongs To” to Project and name the project.
      </p>

      <div className="mt-4">
        {loading && <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>}

        {!loading && visible.length === 0 && (
          <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5">
            <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>
              {documents.length === 0 ? "No documents are filed against a project yet." : "No documents match this search or filter."}
            </p>
          </div>
        )}

        {visible.length > 0 && (
          <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-black/5">
            <table className="w-full min-w-[900px] border-collapse">
              <thead>
                <tr style={{ backgroundColor: "#EFF3FA" }}>
                  {["Document", "Project", "Category", "Expiry", "Uploaded", ""].map((h) => (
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

                      <td style={{ padding: "14px 18px", color: NAVY, fontFamily: "Roboto", fontSize: "13px" }}>{d.linkedName || "—"}</td>
                      <td style={{ padding: "14px 18px", color: "#333333", fontFamily: "Roboto", fontSize: "13px" }}>{d.category}</td>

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
