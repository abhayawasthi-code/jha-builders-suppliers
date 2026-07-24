import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LayoutGrid, CheckCircle2, Hammer, EyeOff, Search, Plus, Pencil, Trash2 } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

const NAVY = "#010D14";
const GOLD = "#FFB703";

const inputStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "14px" };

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

export default function AdminProjects() {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [options, setOptions] = useState({ types: [], categories: {} });
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const { data } = await api.get("/projects/all");
      setProjects(data.projects || []);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    api.get("/projects/options").then(({ data }) => setOptions(data)).catch(() => {});
  }, []);

  const remove = async (p) => {
    if (!window.confirm(`Delete "${p.title}"?`)) return;
    try {
      await api.delete(`/projects/${p._id}`);
      setNotice("Project deleted");
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete the project");
    }
  };

  const categoryList =
    typeFilter === "All"
      ? [...new Set(Object.values(options.categories || {}).flat())]
      : (options.categories || {})[typeFilter] || [];

  const visible = projects
    .filter((p) => (typeFilter === "All" ? true : p.type === typeFilter))
    .filter((p) => (categoryFilter === "All" ? true : p.category === categoryFilter))
    .filter((p) =>
      search.trim() ? [p.title, p.category, p.overlayText].join(" ").toLowerCase().includes(search.trim().toLowerCase()) : true
    );

  const completed = projects.filter((p) => p.type === "Completed").length;
  const ongoing = projects.filter((p) => p.type === "Ongoing").length;
  const inactive = projects.filter((p) => p.status === "Inactive").length;

  return (
    <AdminLayout title="Projects">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard icon={LayoutGrid} value={projects.length} label="Total Projects" bar="#3B82F6" iconBg="#DBEAFE" iconColor="#3B82F6" />
        <StatCard icon={CheckCircle2} value={completed} label="Completed" bar="#22C55E" iconBg="#DCFCE7" iconColor="#22C55E" />
        <StatCard icon={Hammer} value={ongoing} label="Ongoing" bar="#F59E0B" iconBg="#FEF3C7" iconColor="#F59E0B" />
        <StatCard icon={EyeOff} value={inactive} label="Hidden from Website" bar="#EF4444" iconBg="#FEE2E2" iconColor="#EF4444" />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[240px] flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" style={{ width: "1rem", height: "1rem", color: "#8A94A6" }} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search projects…" className="w-full rounded-full border border-black/10 bg-white py-3 pl-11 pr-4 outline-none transition-colors focus:border-[#FFB703]" style={inputStyle} />
        </div>

        <select
          value={typeFilter}
          onChange={(e) => {
            setTypeFilter(e.target.value);
            setCategoryFilter("All");
          }}
          className="rounded-lg border border-black/10 bg-white px-4 py-3 outline-none focus:border-[#FFB703]"
          style={inputStyle}
        >
          <option value="All">All Types</option>
          {(options.types || []).map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="rounded-lg border border-black/10 bg-white px-4 py-3 outline-none focus:border-[#FFB703]" style={inputStyle}>
          <option value="All">All Categories</option>
          {categoryList.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => navigate("/admin/projects/new")}
          className="flex items-center gap-2 rounded-lg font-bold uppercase transition-all duration-300 hover:bg-[#010D14] hover:text-white"
          style={{ backgroundColor: GOLD, color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "12px 24px" }}
        >
          <Plus style={{ width: "1rem", height: "1rem" }} />
          Add Project
        </button>
      </div>

      {error && <div className="mt-5 rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>}
      {notice && <div className="mt-5 rounded-xl bg-green-50 p-4 text-green-800 ring-1 ring-green-200">{notice}</div>}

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
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {visible.map((p) => (
              <div key={p._id} className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5" style={{ borderLeft: `4px solid ${p.status === "Active" ? GOLD : "#E8EAEE"}` }}>
                <div className="h-[150px] w-full" style={{ backgroundColor: "#EFF3FA" }}>
                  <img src={p.image} alt={p.title} className="h-full w-full object-cover" />
                </div>

                <div className="border-t border-black/5 p-4">
                  <p className="truncate font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "14px" }} title={p.title}>{p.title}</p>

                  {p.overlayText && (
                    <p className="mt-1 truncate" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "11px" }}>{p.overlayText}</p>
                  )}

                  <div className="mt-2 flex flex-wrap gap-1">
                    <span className="rounded-full px-2 py-[2px] font-bold" style={{ backgroundColor: p.type === "Completed" ? "#DCFCE7" : "#FEF3C7", color: NAVY, fontSize: "10px" }}>{p.type}</span>
                    <span className="rounded-full px-2 py-[2px]" style={{ backgroundColor: "#EFF3FA", color: NAVY, fontSize: "10px" }}>{p.category}</span>
                    <span className="rounded-full px-2 py-[2px] font-bold" style={{ backgroundColor: p.status === "Active" ? "#C7F0DB" : "#FDECEC", color: NAVY, fontSize: "10px" }}>{p.status}</span>
                    <span className="rounded-full px-2 py-[2px]" style={{ backgroundColor: "#EFF3FA", color: NAVY, fontSize: "10px" }}>#{p.displayOrder}</span>
                  </div>

                  <div className="mt-3 flex gap-2">
                    <button type="button" onClick={() => navigate(`/admin/projects/${p._id}/edit`)} className="flex flex-1 items-center justify-center gap-1 rounded-lg py-2 font-bold transition-colors hover:bg-[#010D14] hover:text-white" style={{ backgroundColor: "#EFF3FA", color: NAVY, fontFamily: "Roboto", fontSize: "12px" }}>
                      <Pencil style={{ width: "0.8rem", height: "0.8rem" }} />
                      Edit
                    </button>

                    <button type="button" onClick={() => remove(p)} title="Delete project" className="grid h-[32px] w-[36px] place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-600 hover:text-white" style={{ backgroundColor: "#FDECEC" }}>
                      <Trash2 style={{ width: "0.8rem", height: "0.8rem" }} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
