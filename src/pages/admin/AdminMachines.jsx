import { useEffect, useMemo, useState } from "react";
import { Wrench, CircleCheck, Hammer, Search, Pencil, Trash2, Plus, X } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

const NAVY = "#010D14";
const GOLD = "#FFB703";

const emptyForm = {
  name: "",
  quantity: 1,
  category: "",
  machineType: "Owned",
  status: "Available",
  manualDailyCost: "",
  rentAmount: "",
  rentPeriod: "Monthly",
};

const PERIOD_DAYS = { Daily: 1, Weekly: 7, Monthly: 30 };

const rupees = (v) => `₹${Number(v || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const inputClass =
  "w-full rounded-lg border border-black/10 px-4 py-3 outline-none transition-colors focus:border-[#FFB703]";
const inputStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "15px" };
const labelStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "13px", fontWeight: 700 };

const STATUS_COLOR = { Available: "#C7F0DB", "In Use": "#BCD6EF", Maintenance: "#FFE3A3" };

function StatCard({ icon: Icon, value, label, accent }) {
  return (
    <div className="flex items-center gap-4 rounded-xl bg-white p-5 shadow-sm ring-1 ring-black/5">
      <span className="grid h-[46px] w-[46px] flex-shrink-0 place-items-center rounded-full" style={{ backgroundColor: accent }}>
        <Icon style={{ width: "1.15rem", height: "1.15rem", color: NAVY }} />
      </span>
      <div>
        <p className="font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "24px", lineHeight: 1 }}>{value}</p>
        <p style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "13px" }}>{label}</p>
      </div>
    </div>
  );
}

export default function AdminMachines() {
  const [machines, setMachines] = useState([]);
  const [stats, setStats] = useState({ totalUnits: 0, availableUnits: 0, inUseUnits: 0, maintenanceUnits: 0 });
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      const { data } = await api.get("/machines");
      setMachines(data.machines);
      setStats(data.stats);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load machines");
    } finally {
      setLoading(false);
    }
  };

  const loadOptions = async () => {
    try {
      const { data } = await api.get("/machines/options");
      setCategories(data.categories || []);
    } catch {
      setCategories([]);
    }
  };

  useEffect(() => {
    load();
    loadOptions();
  }, []);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // Mirrors the server: Owned uses the manual cost, Rented converts the rent
  const previewRate = useMemo(() => {
    if (form.machineType === "Rented") {
      const days = PERIOD_DAYS[form.rentPeriod] || 30;
      return (Number(form.rentAmount) || 0) / days;
    }
    return Number(form.manualDailyCost) || 0;
  }, [form.machineType, form.manualDailyCost, form.rentAmount, form.rentPeriod]);

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const startEdit = (m) => {
    setEditingId(m._id);
    setForm({
      name: m.name,
      quantity: m.quantity,
      category: m.category || "",
      machineType: m.machineType,
      status: m.status,
      manualDailyCost: m.manualDailyCost || "",
      rentAmount: m.rentAmount || "",
      rentPeriod: m.rentPeriod || "Monthly",
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);

    try {
      if (editingId) await api.put(`/machines/${editingId}`, form);
      else await api.post("/machines", form);
      resetForm();
      setShowForm(false);
      await load();
      await loadOptions();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save machine");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (m) => {
    if (!window.confirm(`Delete "${m.name}"?`)) return;
    try {
      await api.delete(`/machines/${m._id}`);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete machine");
    }
  };

  const visible = machines
    .filter((m) => (statusFilter === "All" ? true : m.status === statusFilter))
    .filter((m) =>
      search.trim()
        ? m.name.toLowerCase().includes(search.trim().toLowerCase()) || (m.category || "").toLowerCase().includes(search.trim().toLowerCase())
        : true
    );

  return (
    <AdminLayout title="Machines Dashboard">
      <div className="mb-6 flex justify-end">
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
          {showForm ? "Close Form" : "Add Machine"}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Wrench} value={stats.totalUnits} label="Total Units" accent="#BCD6EF" />
        <StatCard icon={CircleCheck} value={stats.availableUnits} label="Available Units" accent="#C7F0DB" />
        <StatCard icon={Hammer} value={stats.inUseUnits} label="Units In Use" accent="#D6D8F5" />
        <StatCard icon={Wrench} value={stats.maintenanceUnits} label="Units in Maint." accent="#FFE3A3" />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="relative min-w-[260px] flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" style={{ width: "1rem", height: "1rem", color: "#8A94A6" }} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search machines…" className="w-full rounded-full border border-black/10 bg-white py-3 pl-11 pr-4 outline-none transition-colors focus:border-[#FFB703]" style={inputStyle} />
        </div>

        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border border-black/10 bg-white px-4 py-3 outline-none focus:border-[#FFB703]" style={inputStyle}>
          <option value="All">All</option>
          <option value="Available">Available</option>
          <option value="In Use">In Use</option>
          <option value="Maintenance">Maintenance</option>
        </select>
      </div>

      {error && <div className="mt-6 rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="mt-6 rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            <div>
              <label className="mb-2 block" style={labelStyle}>Machine Name</label>
              <input name="name" value={form.name} onChange={handleChange} required placeholder="JCB 3DX" className={inputClass} style={inputStyle} />
            </div>

            <div>
              <label className="mb-2 block" style={labelStyle}>Quantity (Total Stock)</label>
              <input type="number" min="1" name="quantity" value={form.quantity} onChange={handleChange} required className={inputClass} style={inputStyle} />
            </div>

            <div>
              <label className="mb-2 block" style={labelStyle}>Category</label>
              <input name="category" value={form.category} onChange={handleChange} list="machine-categories" placeholder="Select or type" className={inputClass} style={inputStyle} />
              <datalist id="machine-categories">
                {categories.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </div>

            <div>
              <label className="mb-2 block" style={labelStyle}>Machine Type</label>
              <select name="machineType" value={form.machineType} onChange={handleChange} className={inputClass} style={inputStyle}>
                <option value="Owned">Owned (खुद की)</option>
                <option value="Rented">Rented (किराये की)</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block" style={labelStyle}>Status</label>
              <select name="status" value={form.status} onChange={handleChange} className={inputClass} style={inputStyle}>
                <option value="Available">Available</option>
                <option value="In Use">In Use</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>

            {form.machineType === "Owned" ? (
              <div>
                <label className="mb-2 block" style={labelStyle}>Manual Daily Cost (₹)</label>
                <input type="number" min="0" step="0.01" name="manualDailyCost" value={form.manualDailyCost} onChange={handleChange} placeholder="Owner's Estimated Daily Cost" className={inputClass} style={inputStyle} />
              </div>
            ) : (
              <>
                <div>
                  <label className="mb-2 block" style={labelStyle}>Rent Amount (₹)</label>
                  <input type="number" min="0" step="0.01" name="rentAmount" value={form.rentAmount} onChange={handleChange} placeholder="e.g. 45000" className={inputClass} style={inputStyle} />
                </div>

                <div>
                  <label className="mb-2 block" style={labelStyle}>Rent Period</label>
                  <select name="rentPeriod" value={form.rentPeriod} onChange={handleChange} className={inputClass} style={inputStyle}>
                    <option value="Daily">Daily</option>
                    <option value="Weekly">Weekly (÷7)</option>
                    <option value="Monthly">Monthly (÷30)</option>
                  </select>
                </div>
              </>
            )}
          </div>

          <div className="mt-6 rounded-lg p-4" style={{ backgroundColor: "#EFF3FA" }}>
            <p style={{ color: NAVY, fontFamily: "Roboto", fontSize: "14px" }}>
              <span style={{ fontWeight: 700 }}>Estimated Daily Rate (Preview): </span>
              <span style={{ fontWeight: 700 }}>{rupees(previewRate)}</span> (per unit)
            </p>
            <p className="mt-1" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>
              This is the estimated daily rate based on your input (Manual Cost for Owned, or Converted Rate for Rented).
            </p>
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button type="button" onClick={() => { setShowForm(false); resetForm(); }} className="rounded-lg font-bold transition-colors hover:bg-[#E8EAEE]" style={{ backgroundColor: "#FFFFFF", color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "12px 28px" }}>
              Cancel
            </button>

            <button type="submit" disabled={saving} className="rounded-lg font-bold text-white transition-colors hover:opacity-90 disabled:opacity-60" style={{ backgroundColor: "#16A34A", fontFamily: "Roboto", fontSize: "14px", padding: "12px 28px" }}>
              {saving ? "Saving…" : editingId ? "Update Machine" : "Save Machine"}
            </button>
          </div>
        </form>
      )}

      <div className="mt-6">
        {loading && <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>}

        {!loading && visible.length === 0 && (
          <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5">
            <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>
              {machines.length === 0 ? "No machines yet. Click Add Machine to create your first one." : "No machines match this search or filter."}
            </p>
          </div>
        )}

        {visible.length > 0 && (
          <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-black/5">
            <table className="w-full min-w-[820px] border-collapse">
              <thead>
                <tr style={{ backgroundColor: "#EFF3FA" }}>
                  {["Machine", "Category", "Type", "Qty", "Daily Rate", "Status", ""].map((h) => (
                    <th key={h} className="text-left" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "12px", fontWeight: 700, letterSpacing: "1px", padding: "14px 18px", textTransform: "uppercase" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map((m) => (
                  <tr key={m._id} className="border-t border-black/5">
                    <td style={{ padding: "14px 18px" }}>
                      <span style={{ color: NAVY, fontFamily: "Roboto", fontSize: "15px", fontWeight: 700 }}>{m.name}</span>
                    </td>
                    <td style={{ padding: "14px 18px", color: "#333333", fontFamily: "Roboto", fontSize: "14px" }}>{m.category || "—"}</td>
                    <td style={{ padding: "14px 18px" }}>
                      <span className="rounded-full px-3 py-[3px] font-bold" style={{ backgroundColor: m.machineType === "Owned" ? "#EFF3FA" : "#FFE3A3", color: NAVY, fontSize: "11px" }}>
                        {m.machineType}
                      </span>
                    </td>
                    <td style={{ padding: "14px 18px", color: NAVY, fontFamily: "Roboto", fontSize: "14px" }}>{m.quantity}</td>
                    <td style={{ padding: "14px 18px", color: NAVY, fontFamily: "Roboto", fontSize: "14px" }}>
                      {rupees(m.dailyRate)}
                      {m.machineType === "Rented" && (
                        <span style={{ color: "#8A94A6", fontSize: "12px" }}> ({rupees(m.rentAmount)}/{m.rentPeriod.toLowerCase()})</span>
                      )}
                    </td>
                    <td style={{ padding: "14px 18px" }}>
                      <span className="rounded-full px-3 py-[4px] font-bold" style={{ backgroundColor: STATUS_COLOR[m.status] || "#EFF3FA", color: NAVY, fontSize: "11px" }}>
                        {m.status}
                      </span>
                    </td>
                    <td style={{ padding: "14px 18px" }}>
                      <div className="flex justify-end gap-2">
                        <button type="button" onClick={() => startEdit(m)} title="Edit machine" className="grid h-[34px] w-[34px] place-items-center rounded-lg transition-colors hover:bg-[#010D14] hover:text-white" style={{ backgroundColor: "#EFF3FA", color: NAVY }}>
                          <Pencil style={{ width: "0.85rem", height: "0.85rem" }} />
                        </button>

                        <button type="button" onClick={() => remove(m)} title="Delete machine" className="grid h-[34px] w-[34px] place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-600 hover:text-white" style={{ backgroundColor: "#FDECEC" }}>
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
