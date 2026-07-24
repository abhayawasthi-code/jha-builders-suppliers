import { useEffect, useState } from "react";
import { Briefcase, User, Mail, Phone, Calendar, MapPin, NotebookPen, ArrowRight, Search, Plus, X, Pencil, Trash2 } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

const NAVY = "#010D14";
const INDIGO = "#4F46E5";
const AMBER = "#B45309";

const today = () => new Date().toISOString().slice(0, 10);

const emptyForm = { fullName: "", email: "", phone: "", joiningDate: today(), address: "", notes: "", status: "Active" };

// Underlined inputs, like the mock
const lineInput =
  "w-full border-0 border-b border-black/20 bg-transparent px-1 py-2 outline-none transition-colors focus:border-[#4F46E5]";
const boxInput =
  "w-full rounded-lg border border-black/15 bg-transparent px-3 py-2.5 outline-none transition-colors focus:border-[#B45309]";
const inputStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "15px" };

function LineField({ icon: Icon, label, required, children }) {
  return (
    <div>
      <label className="mb-1 flex items-center gap-2" style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "13px" }}>
        <Icon style={{ width: "0.85rem", height: "0.85rem" }} />
        {label}
        {required && <span style={{ color: "#DC2626" }}>*</span>}
      </label>
      {children}
    </div>
  );
}

const formatDate = (v) =>
  v ? new Date(v).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—";

export default function AdminManagers() {
  const [managers, setManagers] = useState([]);
  const [stats, setStats] = useState({ totalManagers: 0, active: 0, inactive: 0 });
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      const { data } = await api.get("/managers");
      setManagers(data.managers);
      setStats(data.stats);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load managers");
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

  const startEdit = (m) => {
    setEditingId(m._id);
    setForm({
      fullName: m.fullName,
      email: m.email,
      phone: m.phone,
      joiningDate: m.joiningDate ? m.joiningDate.slice(0, 10) : today(),
      address: m.address,
      notes: m.notes || "",
      status: m.status,
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);

    try {
      if (editingId) await api.put(`/managers/${editingId}`, form);
      else await api.post("/managers", form);
      resetForm();
      setShowForm(false);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save manager");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (m) => {
    if (!window.confirm(`Delete "${m.fullName}"?`)) return;
    try {
      await api.delete(`/managers/${m._id}`);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete manager");
    }
  };

  const visible = managers.filter((m) =>
    search.trim() ? [m.fullName, m.email, m.phone].join(" ").toLowerCase().includes(search.trim().toLowerCase()) : true
  );

  return (
    <AdminLayout title="Manage Project Managers">
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <p style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "15px" }}>
          Total: <strong style={{ color: NAVY }}>{stats.totalManagers}</strong>
          <span className="mx-2">·</span>
          Active: <strong style={{ color: "#16A34A" }}>{stats.active}</strong>
        </p>

        <div className="relative ml-auto min-w-[240px] flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" style={{ width: "1rem", height: "1rem", color: "#8A94A6" }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search manager…"
            className="w-full rounded-full border border-black/10 bg-white py-3 pl-11 pr-4 outline-none transition-colors focus:border-[#4F46E5]"
            style={{ ...inputStyle, fontSize: "14px" }}
          />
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
          style={{ backgroundColor: showForm ? "#EF4444" : INDIGO, fontFamily: "Roboto", fontSize: "14px", padding: "12px 26px" }}
        >
          {showForm ? <X style={{ width: "1rem", height: "1rem" }} /> : <Plus style={{ width: "1rem", height: "1rem" }} />}
          {showForm ? "Close Form" : "Create Project Manager"}
        </button>
      </div>

      {error && <div className="mb-6 rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-8 rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
          <h2 className="flex items-center gap-2 border-b border-black/10 pb-4 font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "20px" }}>
            <Briefcase style={{ width: "1.2rem", height: "1.2rem", color: INDIGO }} />
            {editingId ? "Edit Project Manager" : "Create Project Manager"}
          </h2>

          {/* Personal & Contact */}
          <div className="mt-6 rounded-xl p-5" style={{ backgroundColor: "#F5F6FE", border: "1px solid #E0E3FA" }}>
            <h3 className="mb-5 flex items-center gap-2 border-b pb-3 font-bold" style={{ color: INDIGO, fontFamily: "Roboto", fontSize: "17px", borderColor: "#E0E3FA" }}>
              <ArrowRight style={{ width: "1rem", height: "1rem" }} />
              Personal &amp; Contact (Required)
            </h3>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <LineField icon={User} label="Full Name" required>
                <input name="fullName" value={form.fullName} onChange={handleChange} required className={lineInput} style={inputStyle} />
              </LineField>

              <LineField icon={Mail} label="Email Address (Contact)" required>
                <input type="email" name="email" value={form.email} onChange={handleChange} required className={lineInput} style={inputStyle} />
              </LineField>

              <LineField icon={Phone} label="Phone Number" required>
                <input name="phone" value={form.phone} onChange={handleChange} required placeholder="9876543210" className={lineInput} style={inputStyle} />
              </LineField>
            </div>
          </div>

          {/* Employment & Additional */}
          <div className="mt-6 rounded-xl p-5" style={{ backgroundColor: "#FFFCF4", border: "1px solid #F5E6C8" }}>
            <h3 className="mb-5 flex items-center gap-2 border-b pb-3 font-bold" style={{ color: AMBER, fontFamily: "Roboto", fontSize: "17px", borderColor: "#F5E6C8" }}>
              <ArrowRight style={{ width: "1rem", height: "1rem" }} />
              Employment &amp; Additional Details
            </h3>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <LineField icon={Calendar} label="Joining Date" required>
                <input type="date" name="joiningDate" value={form.joiningDate} onChange={handleChange} required className={lineInput} style={inputStyle} />
              </LineField>

              <LineField icon={NotebookPen} label="Notes (Optional)">
                <textarea name="notes" value={form.notes} onChange={handleChange} rows={3} placeholder="Enter any special remarks or instructions…" className={boxInput} style={inputStyle} />
              </LineField>

              <div className="md:col-span-2">
                <LineField icon={MapPin} label="Full Residential Address (Required)" required>
                  <textarea name="address" value={form.address} onChange={handleChange} required rows={3} placeholder="Enter full residential address…" className={boxInput} style={inputStyle} />
                </LineField>
              </div>

              <LineField icon={User} label="Status">
                <select name="status" value={form.status} onChange={handleChange} className={lineInput} style={inputStyle}>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </LineField>
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button type="button" onClick={() => { setShowForm(false); resetForm(); }} className="rounded-lg font-bold transition-colors hover:bg-[#E8EAEE]" style={{ backgroundColor: "#FFFFFF", color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "12px 28px" }}>
              Cancel
            </button>

            <button type="submit" disabled={saving} className="rounded-full font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-60" style={{ backgroundColor: INDIGO, fontFamily: "Roboto", fontSize: "14px", padding: "12px 32px" }}>
              {saving ? "Saving…" : editingId ? "Update Manager" : "Create Manager"}
            </button>
          </div>
        </form>
      )}

      {loading && <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>}

      {!loading && visible.length === 0 && (
        <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5">
          <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>
            {managers.length === 0 ? "No project managers yet. Click Create Project Manager to add the first one." : "No managers match this search."}
          </p>
        </div>
      )}

      {visible.length > 0 && (
        <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-black/5">
          <table className="w-full min-w-[900px] border-collapse">
            <thead>
              <tr style={{ backgroundColor: "#EFF3FA" }}>
                {["ID", "Name", "Email", "Phone", "Joining Date", "Address", "Status", "Actions"].map((h) => (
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
                    <span className="rounded-md px-2 py-1 font-bold" style={{ backgroundColor: "#EFF3FA", color: NAVY, fontFamily: "Roboto", fontSize: "12px" }}>
                      {m.managerId || "—"}
                    </span>
                  </td>
                  <td style={{ padding: "14px 18px" }}>
                    <span style={{ color: NAVY, fontFamily: "Roboto", fontSize: "15px", fontWeight: 700 }}>{m.fullName}</span>
                    {m.notes && (
                      <>
                        <br />
                        <span style={{ color: "#8A94A6", fontSize: "12px" }}>{m.notes.slice(0, 40)}</span>
                      </>
                    )}
                  </td>
                  <td style={{ padding: "14px 18px" }}>
                    <a href={`mailto:${m.email}`} style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "13px" }}>{m.email}</a>
                  </td>
                  <td style={{ padding: "14px 18px" }}>
                    <a href={`tel:${m.phone}`} style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "13px" }}>{m.phone}</a>
                  </td>
                  <td style={{ padding: "14px 18px", color: NAVY, fontFamily: "Roboto", fontSize: "13px" }}>{formatDate(m.joiningDate)}</td>
                  <td className="max-w-[220px] truncate" style={{ padding: "14px 18px", color: "#5A6472", fontFamily: "Roboto", fontSize: "13px" }} title={m.address}>
                    {m.address}
                  </td>
                  <td style={{ padding: "14px 18px" }}>
                    <span className="rounded-full px-3 py-[4px] font-bold" style={{ backgroundColor: m.status === "Active" ? "#C7F0DB" : "#FDECEC", color: NAVY, fontSize: "11px" }}>
                      {m.status}
                    </span>
                  </td>
                  <td style={{ padding: "14px 18px" }}>
                    <div className="flex justify-end gap-2">
                      <button type="button" onClick={() => startEdit(m)} title="Edit manager" className="grid h-[34px] w-[34px] place-items-center rounded-lg transition-colors hover:bg-[#010D14] hover:text-white" style={{ backgroundColor: "#EFF3FA", color: NAVY }}>
                        <Pencil style={{ width: "0.85rem", height: "0.85rem" }} />
                      </button>

                      <button type="button" onClick={() => remove(m)} title="Delete manager" className="grid h-[34px] w-[34px] place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-600 hover:text-white" style={{ backgroundColor: "#FDECEC" }}>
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
    </AdminLayout>
  );
}
