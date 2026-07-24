import { useEffect, useState } from "react";
import { User, Star, MapPin, Layers, Search, Plus, X, Pencil, Trash2, Package } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

const NAVY = "#010D14";

const emptyForm = {
  name: "",
  contactPerson: "",
  phone: "",
  email: "",
  city: "",
  gstNumber: "",
  address: "",
  materialPrices: [],
  rating: 3,
  isLocal: false,
  pendingOrders: 0,
};

const inputClass =
  "w-full rounded-lg border border-black/10 px-3 py-2.5 outline-none transition-colors focus:border-[#FFB703]";
const inputStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "14px" };
const labelStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "13px", fontWeight: 700 };

const rupees = (v) => `₹${Number(v || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
const stars = (n) => "★".repeat(n) + "☆".repeat(5 - n);

function StatCard({ icon: Icon, value, label, bar, iconColor }) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-black/5" style={{ borderLeft: `5px solid ${bar}` }}>
      <Icon style={{ width: "1.4rem", height: "1.4rem", color: iconColor }} />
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
        {required && <span style={{ color: "#DC2626" }}>*</span>}
      </label>
      {children}
    </div>
  );
}

export default function AdminSuppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [stats, setStats] = useState({ totalSuppliers: 0, topRated: 0, localSuppliers: 0, pendingOrders: 0 });
  const [materials, setMaterials] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pick, setPick] = useState({ materialId: "", price: "" });

  const load = async () => {
    try {
      const { data } = await api.get("/suppliers");
      setSuppliers(data.suppliers);
      setStats(data.stats);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load suppliers");
    } finally {
      setLoading(false);
    }
  };

  const loadOptions = async () => {
    try {
      const { data } = await api.get("/suppliers/options");
      setMaterials(data.materials || []);
    } catch {
      setMaterials([]);
    }
  };

  useEffect(() => {
    load();
    loadOptions();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const pickedMaterial = materials.find((m) => m._id === pick.materialId);

  const addMaterialRow = () => {
    if (!pickedMaterial || pick.price === "") return;

    setForm((f) => ({
      ...f,
      materialPrices: [
        ...f.materialPrices,
        { material: pickedMaterial._id, materialName: pickedMaterial.name, unit: pickedMaterial.unit, price: pick.price },
      ],
    }));
    setPick({ materialId: "", price: "" });
  };

  const removeMaterialRow = (index) =>
    setForm((f) => ({ ...f, materialPrices: f.materialPrices.filter((_, i) => i !== index) }));

  const resetForm = () => {
    setForm(emptyForm);
    setPick({ materialId: "", price: "" });
    setEditingId(null);
  };

  const startEdit = (s) => {
    setEditingId(s._id);
    setForm({
      name: s.name,
      contactPerson: s.contactPerson || "",
      phone: s.phone,
      email: s.email || "",
      city: s.city || "",
      gstNumber: s.gstNumber || "",
      address: s.address || "",
      materialPrices: s.materialPrices || [],
      rating: s.rating,
      isLocal: s.isLocal,
      pendingOrders: s.pendingOrders || 0,
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);

    try {
      if (editingId) await api.put(`/suppliers/${editingId}`, form);
      else await api.post("/suppliers", form);
      resetForm();
      setShowForm(false);
      await load();
      await loadOptions();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save supplier");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (s) => {
    if (!window.confirm(`Delete "${s.name}"?`)) return;
    try {
      await api.delete(`/suppliers/${s._id}`);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete supplier");
    }
  };

  const visible = suppliers.filter((s) =>
    search.trim()
      ? [s.name, s.city, s.contactPerson].join(" ").toLowerCase().includes(search.trim().toLowerCase())
      : true
  );

  return (
    <AdminLayout title="Suppliers Management">
      <p className="-mt-2 mb-6" style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "15px" }}>
        An overview of all your suppliers and their details.
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={User} value={stats.totalSuppliers} label="Total Suppliers" bar="#3B82F6" iconColor="#3B82F6" />
        <StatCard icon={Star} value={stats.topRated} label="Top Rated" bar="#F59E0B" iconColor="#F59E0B" />
        <StatCard icon={MapPin} value={stats.localSuppliers} label="Local Suppliers" bar="#14B8A6" iconColor="#14B8A6" />
        <StatCard icon={Layers} value={stats.pendingOrders} label="Pending Orders" bar="#EF4444" iconColor="#EF4444" />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[260px] flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" style={{ width: "1rem", height: "1rem", color: "#8A94A6" }} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search suppliers…" className="w-full rounded-full border border-black/10 bg-white py-3 pl-11 pr-4 outline-none transition-colors focus:border-[#FFB703]" style={inputStyle} />
        </div>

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
          style={{ backgroundColor: showForm ? "#EF4444" : "#2563EB", fontFamily: "Roboto", fontSize: "14px", padding: "12px 26px" }}
        >
          {showForm ? <X style={{ width: "1rem", height: "1rem" }} /> : <Plus style={{ width: "1rem", height: "1rem" }} />}
          {showForm ? "Close Form" : "Add Supplier"}
        </button>
      </div>

      {error && <div className="mt-6 rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="mt-6 rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Field label="Supplier Name" required>
              <input name="name" value={form.name} onChange={handleChange} required placeholder="E.g., ABC Materials" className={inputClass} style={inputStyle} />
            </Field>

            <Field label="Contact Person">
              <input name="contactPerson" value={form.contactPerson} onChange={handleChange} placeholder="E.g., John Doe" className={inputClass} style={inputStyle} />
            </Field>

            <Field label="Phone" required>
              <input name="phone" value={form.phone} onChange={handleChange} required placeholder="E.g., 9876543210" className={inputClass} style={inputStyle} />
            </Field>

            <Field label="Email">
              <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="E.g., info@abc.com" className={inputClass} style={inputStyle} />
            </Field>

            <Field label="City">
              <input name="city" value={form.city} onChange={handleChange} placeholder="E.g., Kolkata" className={inputClass} style={inputStyle} />
            </Field>

            <Field label="GST Number">
              <input name="gstNumber" value={form.gstNumber} onChange={handleChange} placeholder="E.g., 07ABCE1234F5Z6" className={inputClass} style={inputStyle} />
            </Field>

            <div className="md:col-span-2">
              <Field label="Address">
                <input name="address" value={form.address} onChange={handleChange} placeholder="Full Address" className={inputClass} style={inputStyle} />
              </Field>
            </div>
          </div>

          {/* Material price list */}
          <div className="mt-6">
            <label className="mb-2 block" style={labelStyle}>
              Material Price List <span style={{ fontWeight: 400, color: "#5A6472" }}>(Items supplied by this vendor)</span>
            </label>

            <div className="rounded-lg p-4" style={{ backgroundColor: "#F5F7FA" }}>
              {form.materialPrices.length > 0 && (
                <div className="mb-4 flex flex-col gap-2">
                  {form.materialPrices.map((row, i) => (
                    <div key={`${row.materialName}-${i}`} className="flex items-center justify-between rounded-lg bg-white px-4 py-3">
                      <span className="flex items-center gap-2" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "14px" }}>
                        <Package style={{ width: "0.9rem", height: "0.9rem", color: "#8A94A6" }} />
                        <strong>{row.materialName}</strong>
                        {row.unit && <span style={{ color: "#8A94A6", fontSize: "12px" }}>· {row.unit}</span>}
                        <span style={{ color: "#16A34A", fontWeight: 700 }}>{rupees(row.price)}</span>
                      </span>

                      <button type="button" onClick={() => removeMaterialRow(i)} title="Remove" className="grid h-[30px] w-[30px] place-items-center rounded-md text-red-600 transition-colors hover:bg-red-600 hover:text-white" style={{ backgroundColor: "#FDECEC" }}>
                        <X style={{ width: "0.8rem", height: "0.8rem" }} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <Field label="Select Material" required>
                  <select value={pick.materialId} onChange={(e) => setPick((p) => ({ ...p, materialId: e.target.value }))} className={inputClass} style={inputStyle}>
                    <option value="">Choose material</option>
                    {materials.map((m) => (
                      <option key={m._id} value={m._id}>{m.name}</option>
                    ))}
                  </select>
                </Field>

                <Field label="Unit">
                  <input value={pickedMaterial?.unit || ""} readOnly placeholder="—" className={`${inputClass} cursor-not-allowed`} style={{ ...inputStyle, backgroundColor: "#EFF3FA", color: "#8A94A6" }} />
                </Field>

                <Field label="Price (₹)" required>
                  <input type="number" min="0" step="0.01" value={pick.price} onChange={(e) => setPick((p) => ({ ...p, price: e.target.value }))} placeholder={pickedMaterial?.costPerUnit || "0"} className={inputClass} style={inputStyle} />
                </Field>
              </div>

              <button type="button" onClick={addMaterialRow} disabled={!pick.materialId || pick.price === ""} className="mt-4 rounded-lg font-bold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50" style={{ backgroundColor: "#2563EB", fontFamily: "Roboto", fontSize: "13px", padding: "10px 20px" }}>
                Add Material
              </button>

              {materials.length === 0 && (
                <p className="mt-3" style={{ color: "#B45309", fontFamily: "Roboto", fontSize: "12px" }}>
                  No materials yet — add them under Materials first, then they will appear here.
                </p>
              )}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            <Field label="Rating">
              <select name="rating" value={form.rating} onChange={handleChange} className={inputClass} style={{ ...inputStyle, color: "#F59E0B" }}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n} style={{ color: NAVY }}>{stars(n)} ({n})</option>
                ))}
              </select>
            </Field>

            <Field label="Pending Orders">
              <input type="number" min="0" name="pendingOrders" value={form.pendingOrders} onChange={handleChange} className={inputClass} style={inputStyle} />
            </Field>

            <Field label="Local Supplier">
              <label className="flex cursor-pointer items-center gap-3 rounded-lg px-4 py-2.5" style={{ backgroundColor: "#EFF3FA" }}>
                <input type="checkbox" name="isLocal" checked={form.isLocal} onChange={handleChange} className="h-[18px] w-[18px] accent-[#14B8A6]" />
                <span style={{ color: NAVY, fontFamily: "Roboto", fontSize: "14px" }}>{form.isLocal ? "Yes" : "No"}</span>
              </label>
            </Field>
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button type="button" onClick={() => { setShowForm(false); resetForm(); }} className="rounded-lg font-bold transition-colors hover:bg-[#E8EAEE]" style={{ backgroundColor: "#FFFFFF", color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "12px 28px" }}>
              Cancel
            </button>

            <button type="submit" disabled={saving} className="rounded-lg font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-60" style={{ backgroundColor: "#16A34A", fontFamily: "Roboto", fontSize: "14px", padding: "12px 28px" }}>
              {saving ? "Saving…" : editingId ? "Update Supplier" : "Save Supplier"}
            </button>
          </div>
        </form>
      )}

      <div className="mt-6">
        {loading && <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>}

        {!loading && visible.length === 0 && (
          <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5">
            <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>
              {suppliers.length === 0 ? "No suppliers yet. Click Add Supplier to create your first one." : "No suppliers match this search."}
            </p>
          </div>
        )}

        {visible.length > 0 && (
          <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-black/5">
            <table className="w-full min-w-[980px] border-collapse">
              <thead>
                <tr style={{ backgroundColor: "#EFF3FA" }}>
                  {["Supplier", "Contact", "City", "GST", "Materials", "Rating", "Pending", ""].map((h) => (
                    <th key={h} className="text-left" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "12px", fontWeight: 700, letterSpacing: "1px", padding: "14px 18px", textTransform: "uppercase" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map((s) => (
                  <tr key={s._id} className="border-t border-black/5">
                    <td style={{ padding: "14px 18px" }}>
                      <span style={{ color: NAVY, fontFamily: "Roboto", fontSize: "15px", fontWeight: 700 }}>{s.name}</span>
                      {s.isLocal && (
                        <span className="ml-2 rounded-full px-2 py-[2px] font-bold" style={{ backgroundColor: "#CCFBF1", color: "#0F766E", fontSize: "10px" }}>LOCAL</span>
                      )}
                    </td>
                    <td style={{ padding: "14px 18px", fontFamily: "Roboto", fontSize: "14px" }}>
                      <span style={{ color: NAVY }}>{s.contactPerson || "—"}</span>
                      <br />
                      <a href={`tel:${s.phone}`} style={{ color: "#5A6472", fontSize: "13px" }}>{s.phone}</a>
                    </td>
                    <td style={{ padding: "14px 18px", color: "#333333", fontFamily: "Roboto", fontSize: "14px" }}>{s.city || "—"}</td>
                    <td style={{ padding: "14px 18px", color: "#5A6472", fontFamily: "Roboto", fontSize: "13px" }}>{s.gstNumber || "—"}</td>
                    <td style={{ padding: "14px 18px", color: NAVY, fontFamily: "Roboto", fontSize: "14px" }}>{s.materialPrices?.length || 0}</td>
                    <td style={{ padding: "14px 18px", color: "#F59E0B", fontSize: "14px" }}>{stars(s.rating)}</td>
                    <td style={{ padding: "14px 18px", color: NAVY, fontFamily: "Roboto", fontSize: "14px" }}>{s.pendingOrders || 0}</td>
                    <td style={{ padding: "14px 18px" }}>
                      <div className="flex justify-end gap-2">
                        <button type="button" onClick={() => startEdit(s)} title="Edit supplier" className="grid h-[34px] w-[34px] place-items-center rounded-lg transition-colors hover:bg-[#010D14] hover:text-white" style={{ backgroundColor: "#EFF3FA", color: NAVY }}>
                          <Pencil style={{ width: "0.85rem", height: "0.85rem" }} />
                        </button>

                        <button type="button" onClick={() => remove(s)} title="Delete supplier" className="grid h-[34px] w-[34px] place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-600 hover:text-white" style={{ backgroundColor: "#FDECEC" }}>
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
