import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Wrench, CheckCircle2, EyeOff, Search, Plus, Pencil, Trash2 } from "lucide-react";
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

export default function AdminServices() {
  const navigate = useNavigate();

  const [services, setServices] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const { data } = await api.get("/services/all");
      setServices(data.services || []);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load services");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (s) => {
    if (!window.confirm(`Delete "${s.title}"?`)) return;
    try {
      await api.delete(`/services/${s._id}`);
      setNotice("Service deleted");
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete the service");
    }
  };

  const visible = services
    .filter((s) => (statusFilter === "All" ? true : s.status === statusFilter))
    .filter((s) =>
      search.trim() ? [s.title, s.description].join(" ").toLowerCase().includes(search.trim().toLowerCase()) : true
    );

  const active = services.filter((s) => s.status === "Active").length;
  const inactive = services.filter((s) => s.status === "Inactive").length;

  return (
    <AdminLayout title="Services">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <StatCard icon={Wrench} value={services.length} label="Total Services" bar="#3B82F6" iconBg="#DBEAFE" iconColor="#3B82F6" />
        <StatCard icon={CheckCircle2} value={active} label="Live on Website" bar="#22C55E" iconBg="#DCFCE7" iconColor="#22C55E" />
        <StatCard icon={EyeOff} value={inactive} label="Hidden from Website" bar="#EF4444" iconBg="#FEE2E2" iconColor="#EF4444" />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[240px] flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" style={{ width: "1rem", height: "1rem", color: "#8A94A6" }} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search services…" className="w-full rounded-full border border-black/10 bg-white py-3 pl-11 pr-4 outline-none transition-colors focus:border-[#FFB703]" style={inputStyle} />
        </div>

        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border border-black/10 bg-white px-4 py-3 outline-none focus:border-[#FFB703]" style={inputStyle}>
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <button
          type="button"
          onClick={() => navigate("/admin/services/new")}
          className="flex items-center gap-2 rounded-lg font-bold uppercase transition-all duration-300 hover:bg-[#010D14] hover:text-white"
          style={{ backgroundColor: GOLD, color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "12px 24px" }}
        >
          <Plus style={{ width: "1rem", height: "1rem" }} />
          Add Service
        </button>
      </div>

      {error && <div className="mt-5 rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>}
      {notice && <div className="mt-5 rounded-xl bg-green-50 p-4 text-green-800 ring-1 ring-green-200">{notice}</div>}

      <div className="mt-6">
        {loading && <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>}

        {!loading && visible.length === 0 && (
          <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5">
            <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>
              {services.length === 0 ? "No services yet. Click Add Service to create the first one." : "No services match this search or filter."}
            </p>
          </div>
        )}

        {visible.length > 0 && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {visible.map((s) => (
              <div key={s._id} className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5" style={{ borderLeft: `4px solid ${s.status === "Active" ? GOLD : "#E8EAEE"}` }}>
                <div className="relative h-[150px] w-full" style={{ backgroundColor: "#EFF3FA" }}>
                  <img src={s.image} alt={s.title} className="h-full w-full object-cover" />
                  {s.icon && (
                    <span className="absolute bottom-[-20px] left-4 grid h-[44px] w-[44px] place-items-center rounded-full ring-1 ring-black/10" style={{ backgroundColor: "#FFFFFF", padding: "8px" }}>
                      <img src={s.icon} alt="" className="h-full w-full object-contain" />
                    </span>
                  )}
                </div>

                <div className="border-t border-black/5 p-4 pt-7">
                  <p className="truncate font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "14px" }} title={s.title}>{s.title}</p>

                  {s.description && (
                    <p className="mt-1 line-clamp-2" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "11px" }}>{s.description}</p>
                  )}

                  <div className="mt-2 flex flex-wrap gap-1">
                    <span className="rounded-full px-2 py-[2px] font-bold" style={{ backgroundColor: s.status === "Active" ? "#C7F0DB" : "#FDECEC", color: NAVY, fontSize: "10px" }}>{s.status}</span>
                    <span className="rounded-full px-2 py-[2px]" style={{ backgroundColor: "#EFF3FA", color: NAVY, fontSize: "10px" }}>#{s.displayOrder}</span>
                  </div>

                  <div className="mt-3 flex gap-2">
                    <button type="button" onClick={() => navigate(`/admin/services/${s._id}/edit`)} className="flex flex-1 items-center justify-center gap-1 rounded-lg py-2 font-bold transition-colors hover:bg-[#010D14] hover:text-white" style={{ backgroundColor: "#EFF3FA", color: NAVY, fontFamily: "Roboto", fontSize: "12px" }}>
                      <Pencil style={{ width: "0.8rem", height: "0.8rem" }} />
                      Edit
                    </button>

                    <button type="button" onClick={() => remove(s)} title="Delete service" className="grid h-[32px] w-[36px] place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-600 hover:text-white" style={{ backgroundColor: "#FDECEC" }}>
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
