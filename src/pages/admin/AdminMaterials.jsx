import { useEffect, useState } from "react";
import { Package, Copy, TriangleAlert, CircleX, Search, Plus, X, Pencil, Trash2, Zap, List } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

const NAVY = "#010D14";
const GOLD = "#FFB703";

const emptySpec = { specName: "", unit: "", costPerUnit: "", purchaseDate: "" };
const today = () => new Date().toISOString().slice(0, 10);

const emptyForm = {
  name: "",
  category: "",
  materialType: "Owned Stock",
  supplier: "",
  totalQuantity: "",
  unit: "Piece (pcs)",
  costPerUnit: "",
  lowStockThreshold: 10,
  purchaseDate: today(),
  specifications: [],
};

const inputClass =
  "w-full rounded-lg border border-black/10 px-3 py-2.5 outline-none transition-colors focus:border-[#FFB703]";
const inputStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "14px" };
const labelStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "13px", fontWeight: 700 };

const rupees = (v) => `₹${Number(v || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

function StatCard({ icon: Icon, value, label, bar, iconBg, iconColor }) {
  return (
    <div className="flex flex-col items-center rounded-xl bg-white p-5 shadow-sm ring-1 ring-black/5" style={{ borderLeft: `5px solid ${bar}` }}>
      <span className="grid h-[46px] w-[46px] place-items-center rounded-full" style={{ backgroundColor: iconBg }}>
        <Icon style={{ width: "1.25rem", height: "1.25rem", color: iconColor }} />
      </span>
      <p className="mt-3 font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "26px", lineHeight: 1 }}>{value}</p>
      <p className="mt-1" style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "13px" }}>{label}</p>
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

export default function AdminMaterials() {
  const [materials, setMaterials] = useState([]);
  const [stats, setStats] = useState({ totalMaterials: 0, categories: 0, lowStockItems: 0, outOfStock: 0 });
  const [options, setOptions] = useState({ categories: [], types: [], units: [], suppliers: [] });
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      const { data } = await api.get("/materials");
      setMaterials(data.materials);
      setStats(data.stats);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load materials");
    } finally {
      setLoading(false);
    }
  };

  const loadOptions = async () => {
    try {
      const { data } = await api.get("/materials/options");
      setOptions(data);
    } catch {
      // form still renders
    }
  };

  useEffect(() => {
    load();
    loadOptions();
  }, []);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const addSpec = () => setForm((f) => ({ ...f, specifications: [...f.specifications, { ...emptySpec, purchaseDate: today() }] }));

  const updateSpec = (index, key, value) =>
    setForm((f) => ({ ...f, specifications: f.specifications.map((s, i) => (i === index ? { ...s, [key]: value } : s)) }));

  const removeSpec = (index) => setForm((f) => ({ ...f, specifications: f.specifications.filter((_, i) => i !== index) }));

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const startEdit = (m) => {
    setEditingId(m._id);
    setForm({
      name: m.name,
      category: m.category,
      materialType: m.materialType,
      supplier: m.supplier || "",
      totalQuantity: m.totalQuantity,
      unit: m.unit,
      costPerUnit: m.costPerUnit || "",
      lowStockThreshold: m.lowStockThreshold ?? 10,
      purchaseDate: m.purchaseDate ? m.purchaseDate.slice(0, 10) : today(),
      specifications: (m.specifications || []).map((s) => ({
        specName: s.specName,
        unit: s.unit || "",
        costPerUnit: s.costPerUnit || "",
        purchaseDate: s.purchaseDate ? s.purchaseDate.slice(0, 10) : "",
      })),
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);

    try {
      if (editingId) await api.put(`/materials/${editingId}`, form);
      else await api.post("/materials", form);
      resetForm();
      setShowForm(false);
      await load();
      await loadOptions();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save material");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (m) => {
    if (!window.confirm(`Delete "${m.name}"?`)) return;
    try {
      await api.delete(`/materials/${m._id}`);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete material");
    }
  };

  const stockLabel = (m) => {
    if (m.totalQuantity <= 0) return { text: "Out of Stock", bg: "#FDECEC" };
    if (m.totalQuantity <= m.lowStockThreshold) return { text: "Low Stock", bg: "#FFE3A3" };
    return { text: "In Stock", bg: "#C7F0DB" };
  };

  const visible = materials
    .filter((m) => (categoryFilter === "All Categories" ? true : m.category === categoryFilter))
    .filter((m) =>
      search.trim()
        ? m.name.toLowerCase().includes(search.trim().toLowerCase()) || (m.supplier || "").toLowerCase().includes(search.trim().toLowerCase())
        : true
    );

  return (
    <AdminLayout title="Materials Inventory Dashboard">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Package} value={stats.totalMaterials} label="Total Materials" bar="#A855F7" iconBg="#F3E8FF" iconColor="#A855F7" />
        <StatCard icon={Copy} value={stats.categories} label="Categories" bar="#3B82F6" iconBg="#DBEAFE" iconColor="#3B82F6" />
        <StatCard icon={TriangleAlert} value={stats.lowStockItems} label="Low Stock Items" bar="#F59E0B" iconBg="#FEF3C7" iconColor="#F59E0B" />
        <StatCard icon={CircleX} value={stats.outOfStock} label="Out of Stock" bar="#EF4444" iconBg="#FEE2E2" iconColor="#EF4444" />
      </div>

      <div className="relative mt-6">
        <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" style={{ width: "1rem", height: "1rem", color: "#8A94A6" }} />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search materials…" className="w-full rounded-full border border-black/10 bg-white py-3 pl-11 pr-4 outline-none transition-colors focus:border-[#FFB703]" style={inputStyle} />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="rounded-lg border border-black/10 bg-white px-4 py-3 outline-none focus:border-[#FFB703]" style={inputStyle}>
          <option>All Categories</option>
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
          className="flex items-center gap-2 rounded-full font-bold text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: showForm ? "#EF4444" : "#16A34A", fontFamily: "Roboto", fontSize: "14px", padding: "12px 26px" }}
        >
          {showForm ? <X style={{ width: "1rem", height: "1rem" }} /> : <Plus style={{ width: "1rem", height: "1rem" }} />}
          {showForm ? "Close Form" : "Add Material"}
        </button>
      </div>

      {error && <div className="mt-6 rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="mt-6 rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
          <h2 className="flex items-center gap-2 border-b border-black/10 pb-4 font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "19px" }}>
            <Package style={{ width: "1.1rem", height: "1.1rem", color: "#3B82F6" }} />
            {editingId ? "Edit Material Type" : "Add New Material Type"}
          </h2>

          <div className="mt-6 rounded-xl border border-black/10 p-5">
            <h3 className="mb-5 flex items-center gap-2 font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "15px" }}>
              <List style={{ width: "0.95rem", height: "0.95rem" }} />
              General Details
            </h3>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
              <Field label="Material Name" required>
                <input name="name" value={form.name} onChange={handleChange} required placeholder="e.g., Cement, Primer" className={inputClass} style={inputStyle} />
              </Field>

              <Field label="Material Category" required>
                <select name="category" value={form.category} onChange={handleChange} required className={inputClass} style={inputStyle}>
                  <option value="">Select or Type</option>
                  {options.categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </Field>

              <Field label="Material Type" required>
                <select name="materialType" value={form.materialType} onChange={handleChange} required className={inputClass} style={inputStyle}>
                  {options.types.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </Field>

              <Field label="Supplier (Optional)">
                <input name="supplier" value={form.supplier} onChange={handleChange} list="material-suppliers" placeholder="Select Supplier" className={inputClass} style={inputStyle} />
                <datalist id="material-suppliers">
                  {options.suppliers.map((s) => (
                    <option key={s} value={s} />
                  ))}
                </datalist>
              </Field>

              <Field label="Total Quantity" required>
                <input type="number" min="0" name="totalQuantity" value={form.totalQuantity} onChange={handleChange} required placeholder="Total Stock" className={inputClass} style={inputStyle} />
              </Field>

              <Field label="Unit" required>
                <select name="unit" value={form.unit} onChange={handleChange} required className={inputClass} style={inputStyle}>
                  {options.units.map((u) => (
                    <option key={u} value={u}>{u}</option>
                  ))}
                </select>
              </Field>

              <Field label="Cost / Unit (₹)">
                <input type="number" min="0" step="0.01" name="costPerUnit" value={form.costPerUnit} onChange={handleChange} placeholder="0" className={inputClass} style={inputStyle} />
              </Field>

              <Field label="Purchase Date" required>
                <input type="date" name="purchaseDate" value={form.purchaseDate} onChange={handleChange} required className={inputClass} style={inputStyle} />
              </Field>

              <Field label="Low Stock Alert At">
                <input type="number" min="0" name="lowStockThreshold" value={form.lowStockThreshold} onChange={handleChange} className={inputClass} style={inputStyle} />
              </Field>
            </div>
          </div>

          {/* Specifications */}
          <div className="mt-6 rounded-xl border p-5" style={{ borderColor: "#FDE68A", backgroundColor: "#FFFBEB" }}>
            <h3 className="flex items-center gap-2 font-bold" style={{ color: "#B45309", fontFamily: "Roboto", fontSize: "15px" }}>
              <Zap style={{ width: "0.95rem", height: "0.95rem" }} />
              Specifications
            </h3>
            <p className="mt-2" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "13px" }}>
              Specify details like Grade, Size, or Color. Cost/Unit is inherited from above.
            </p>

            <div className="mt-4 flex flex-col gap-3">
              {form.specifications.map((spec, i) => (
                <div key={i} className="grid grid-cols-1 gap-3 rounded-lg bg-white p-4 md:grid-cols-[2fr_1fr_1fr_1fr_auto]">
                  <Field label="Spec Name" required>
                    <input value={spec.specName} onChange={(e) => updateSpec(i, "specName", e.target.value)} placeholder="e.g., Red Color, 50KG" className={inputClass} style={inputStyle} />
                  </Field>

                  <Field label="Unit">
                    <input value={spec.unit} onChange={(e) => updateSpec(i, "unit", e.target.value)} placeholder={form.unit} className={inputClass} style={inputStyle} />
                  </Field>

                  <Field label="Cost/Unit">
                    <input type="number" min="0" step="0.01" value={spec.costPerUnit} onChange={(e) => updateSpec(i, "costPerUnit", e.target.value)} placeholder={form.costPerUnit || "0"} className={inputClass} style={inputStyle} />
                  </Field>

                  <Field label="Purchase Date">
                    <input type="date" value={spec.purchaseDate} onChange={(e) => updateSpec(i, "purchaseDate", e.target.value)} className={inputClass} style={inputStyle} />
                  </Field>

                  <div className="flex items-end">
                    <button type="button" onClick={() => removeSpec(i)} title="Remove specification" className="grid h-[42px] w-[42px] place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-600 hover:text-white" style={{ backgroundColor: "#FDECEC" }}>
                      <Trash2 style={{ width: "0.9rem", height: "0.9rem" }} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button type="button" onClick={addSpec} className="mt-4 flex items-center gap-2 rounded-lg font-bold text-white transition-opacity hover:opacity-90" style={{ backgroundColor: "#2563EB", fontFamily: "Roboto", fontSize: "13px", padding: "10px 20px" }}>
              <Plus style={{ width: "0.9rem", height: "0.9rem" }} />
              Add Specification
            </button>
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button type="button" onClick={() => { setShowForm(false); resetForm(); }} className="rounded-lg font-bold transition-colors hover:bg-[#E8EAEE]" style={{ backgroundColor: "#FFFFFF", color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "12px 28px" }}>
              Cancel
            </button>

            <button type="submit" disabled={saving} className="rounded-lg font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-60" style={{ backgroundColor: "#16A34A", fontFamily: "Roboto", fontSize: "14px", padding: "12px 28px" }}>
              {saving ? "Saving…" : editingId ? "Update Material" : "Save Material"}
            </button>
          </div>
        </form>
      )}

      <div className="mt-6">
        {loading && <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>}

        {!loading && visible.length === 0 && (
          <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5">
            <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>
              {materials.length === 0 ? "No materials yet. Click Add Material to create your first one." : "No materials match this search or filter."}
            </p>
          </div>
        )}

        {visible.length > 0 && (
          <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-black/5">
            <table className="w-full min-w-[900px] border-collapse">
              <thead>
                <tr style={{ backgroundColor: "#EFF3FA" }}>
                  {["Material", "Category", "Type", "Qty", "Cost/Unit", "Supplier", "Stock", ""].map((h) => (
                    <th key={h} className="text-left" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "12px", fontWeight: 700, letterSpacing: "1px", padding: "14px 18px", textTransform: "uppercase" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map((m) => {
                  const stock = stockLabel(m);
                  return (
                    <tr key={m._id} className="border-t border-black/5">
                      <td style={{ padding: "14px 18px" }}>
                        <span style={{ color: NAVY, fontFamily: "Roboto", fontSize: "15px", fontWeight: 700 }}>{m.name}</span>
                        {m.specifications?.length > 0 && (
                          <span className="ml-2 rounded-full px-2 py-[2px]" style={{ backgroundColor: "#EFF3FA", color: "#5A6472", fontSize: "10px" }}>
                            {m.specifications.length} spec{m.specifications.length > 1 ? "s" : ""}
                          </span>
                        )}
                      </td>
                      <td style={{ padding: "14px 18px", color: "#333333", fontFamily: "Roboto", fontSize: "14px" }}>{m.category}</td>
                      <td style={{ padding: "14px 18px" }}>
                        <span className="rounded-full px-3 py-[3px] font-bold" style={{ backgroundColor: m.materialType === "Owned Stock" ? "#EFF3FA" : "#FFE3A3", color: NAVY, fontSize: "11px" }}>
                          {m.materialType}
                        </span>
                      </td>
                      <td style={{ padding: "14px 18px", color: NAVY, fontFamily: "Roboto", fontSize: "14px" }}>
                        {m.totalQuantity} <span style={{ color: "#8A94A6", fontSize: "12px" }}>{m.unit}</span>
                      </td>
                      <td style={{ padding: "14px 18px", color: NAVY, fontFamily: "Roboto", fontSize: "14px" }}>{rupees(m.costPerUnit)}</td>
                      <td style={{ padding: "14px 18px", color: "#333333", fontFamily: "Roboto", fontSize: "14px" }}>{m.supplier || "—"}</td>
                      <td style={{ padding: "14px 18px" }}>
                        <span className="rounded-full px-3 py-[4px] font-bold" style={{ backgroundColor: stock.bg, color: NAVY, fontSize: "11px" }}>{stock.text}</span>
                      </td>
                      <td style={{ padding: "14px 18px" }}>
                        <div className="flex justify-end gap-2">
                          <button type="button" onClick={() => startEdit(m)} title="Edit material" className="grid h-[34px] w-[34px] place-items-center rounded-lg transition-colors hover:bg-[#010D14] hover:text-white" style={{ backgroundColor: "#EFF3FA", color: NAVY }}>
                            <Pencil style={{ width: "0.85rem", height: "0.85rem" }} />
                          </button>

                          <button type="button" onClick={() => remove(m)} title="Delete material" className="grid h-[34px] w-[34px] place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-600 hover:text-white" style={{ backgroundColor: "#FDECEC" }}>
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
