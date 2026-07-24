import { useEffect, useState } from "react";
import { Plus, X, Pencil, Trash2, IdCard, Check } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

const NAVY = "#010D14";
const GOLD = "#FFB703";

const emptyForm = { name: "", department: "", displayOrder: 0, status: "Active" };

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

export default function AdminDesignations() {
  const [designations, setDesignations] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      const { data } = await api.get("/designations");
      setDesignations(data.designations);
      setDepartments(data.departments || []);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load the master");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const startEdit = (d) => {
    setEditingId(d._id);
    setForm({ name: d.name, department: d.department, displayOrder: d.displayOrder, status: d.status });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setNotice("");
    setSaving(true);

    try {
      if (editingId) {
        await api.put(`/designations/${editingId}`, form);
        setNotice("Role updated");
      } else {
        await api.post("/designations", form);
        setNotice("Role added");
      }
      resetForm();
      setShowForm(false);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save the role");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (d) => {
    if (!window.confirm(`Delete the "${d.name}" role?`)) return;
    try {
      await api.delete(`/designations/${d._id}`);
      setNotice("Role deleted");
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete the role");
    }
  };

  const visible = filter === "All" ? designations : designations.filter((d) => d.department === filter);

  // Group by department for display
  const grouped = visible.reduce((acc, d) => {
    (acc[d.department] = acc[d.department] || []).push(d);
    return acc;
  }, {});

  return (
    <AdminLayout title="Designation Master">
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <p className="flex-1" style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "15px" }}>
          The roles used when adding a team member. Picking a department there shows only its roles.
        </p>

        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-lg border border-black/10 bg-white px-4 py-3 outline-none focus:border-[#FFB703]" style={inputStyle}>
          <option value="All">All Departments</option>
          {departments.map((d) => (
            <option key={d} value={d}>{d}</option>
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
          {showForm ? "Close Form" : "Add Role"}
        </button>
      </div>

      {error && <div className="mb-5 rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>}
      {notice && <div className="mb-5 rounded-xl bg-green-50 p-4 text-green-800 ring-1 ring-green-200">{notice}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-8 rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
          <h2 className="mb-6 flex items-center gap-2 font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "18px" }}>
            <IdCard style={{ width: "1rem", height: "1rem", color: GOLD }} />
            {editingId ? "Edit Role" : "Add Role"}
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            <Field label="Role Name" required>
              <input name="name" value={form.name} onChange={handleChange} required placeholder="Site Engineer" className={inputClass} style={inputStyle} />
            </Field>

            <Field label="Department" required>
              <select name="department" value={form.department} onChange={handleChange} required className={inputClass} style={inputStyle}>
                <option value="">— Select —</option>
                {departments.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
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
              {saving ? "Saving…" : editingId ? "Update Role" : "Add Role"}
            </button>

            <button type="button" onClick={() => { setShowForm(false); resetForm(); }} className="rounded-lg font-bold transition-colors hover:bg-[#E8EAEE]" style={{ backgroundColor: "#FFFFFF", color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "13px 24px" }}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {loading && <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>}

      {!loading && visible.length === 0 && (
        <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5">
          <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>No roles here yet.</p>
        </div>
      )}

      <div className="flex flex-col gap-6">
        {Object.entries(grouped).map(([dept, roles]) => (
          <div key={dept}>
            <p className="mb-3 font-bold uppercase" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "11px", letterSpacing: "1px" }}>
              {dept} · {roles.length}
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {roles.map((d) => (
                <div key={d._id} className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-black/5" style={{ borderLeft: `4px solid ${d.status === "Active" ? GOLD : "#E8EAEE"}` }}>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "14px" }}>{d.name}</p>
                    <span className="rounded-full px-2 py-[2px] font-bold" style={{ backgroundColor: d.status === "Active" ? "#C7F0DB" : "#FDECEC", color: NAVY, fontSize: "10px" }}>{d.status}</span>
                  </div>

                  <button type="button" onClick={() => startEdit(d)} title="Edit" className="grid h-[32px] w-[32px] flex-shrink-0 place-items-center rounded-lg transition-colors hover:bg-[#010D14] hover:text-white" style={{ backgroundColor: "#EFF3FA", color: NAVY }}>
                    <Pencil style={{ width: "0.8rem", height: "0.8rem" }} />
                  </button>

                  <button type="button" onClick={() => remove(d)} title="Delete" className="grid h-[32px] w-[32px] flex-shrink-0 place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-600 hover:text-white" style={{ backgroundColor: "#FDECEC" }}>
                    <Trash2 style={{ width: "0.8rem", height: "0.8rem" }} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-6" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>
        A role in use by a team member cannot be deleted — remove or move the member first.
      </p>
    </AdminLayout>
  );
}
