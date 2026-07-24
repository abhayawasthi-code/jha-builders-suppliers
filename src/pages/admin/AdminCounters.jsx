import { useEffect, useState } from "react";
import { Plus, X, Pencil, Trash2, Check, Hash } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

const NAVY = "#010D14";
const GOLD = "#FFB703";

const emptyForm = { number: "", suffix: "+", title: "", displayOrder: 0, status: "Active" };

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

export default function AdminCounters() {
  const [counters, setCounters] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      const { data } = await api.get("/counters/all");
      setCounters(data.counters);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load counters");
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

  const startEdit = (c) => {
    setEditingId(c._id);
    setForm({ number: c.number, suffix: c.suffix ?? "", title: c.title, displayOrder: c.displayOrder, status: c.status });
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
        await api.put(`/counters/${editingId}`, form);
        setNotice("Counter updated — refresh the website to see it");
      } else {
        await api.post("/counters", form);
        setNotice("Counter added — it is live on the website now");
      }
      resetForm();
      setShowForm(false);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save counter");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (c) => {
    if (!window.confirm(`Delete the "${c.title}" counter?`)) return;
    try {
      await api.delete(`/counters/${c._id}`);
      setNotice("Counter deleted");
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete counter");
    }
  };

  const activeCount = counters.filter((c) => c.status === "Active").length;

  return (
    <AdminLayout title="Counters">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "15px" }}>
          The number cards on the <strong>Home</strong> and <strong>About</strong> pages. Showing{" "}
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
          {showForm ? "Close Form" : "Add Counter"}
        </button>
      </div>

      {error && <div className="mb-5 rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>}
      {notice && <div className="mb-5 rounded-xl bg-green-50 p-4 text-green-800 ring-1 ring-green-200">{notice}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-8 rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
          <h2 className="mb-6 flex items-center gap-2 font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "18px" }}>
            <Hash style={{ width: "1rem", height: "1rem", color: GOLD }} />
            {editingId ? "Edit Counter" : "Add Counter"}
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-5">
            <Field label="Number" required>
              <input type="number" min="0" name="number" value={form.number} onChange={handleChange} required placeholder="266" className={inputClass} style={inputStyle} />
            </Field>

            <Field label="Suffix">
              <input name="suffix" value={form.suffix} onChange={handleChange} placeholder="+" maxLength={4} className={inputClass} style={inputStyle} />
            </Field>

            <div className="xl:col-span-2">
              <Field label="Title" required>
                <input name="title" value={form.title} onChange={handleChange} required placeholder="Successfully Project" className={inputClass} style={inputStyle} />
              </Field>
            </div>

            <Field label="Display Order">
              <input type="number" name="displayOrder" value={form.displayOrder} onChange={handleChange} className={inputClass} style={inputStyle} />
            </Field>
          </div>

          {/* Live preview of the card */}
          <div className="mt-6">
            <p className="mb-2" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>Preview</p>
            <div
              className="flex h-[125px] w-full max-w-[185px] flex-col justify-center"
              style={{ backgroundColor: "#0b1420", padding: "16px 0px 19px 20px", boxSizing: "border-box" }}
            >
              <div className="flex items-start">
                <span className="font-bold text-[#FFB703]" style={{ fontSize: "40px", lineHeight: 1 }}>{form.number || 0}</span>
                <span className="font-bold text-[#FFB703]" style={{ fontSize: "40px", lineHeight: 1 }}>{form.suffix}</span>
              </div>
              <span className="mt-4 block text-[16px] font-bold text-white">{form.title || "Title"}</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <select name="status" value={form.status} onChange={handleChange} className="rounded-lg border border-black/10 px-4 py-3 outline-none focus:border-[#FFB703]" style={inputStyle}>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            <button type="submit" disabled={saving} className="flex items-center gap-2 rounded-lg font-bold uppercase transition-all duration-300 hover:bg-[#010D14] hover:text-white disabled:opacity-60" style={{ backgroundColor: GOLD, color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "13px 30px" }}>
              <Check style={{ width: "1rem", height: "1rem" }} />
              {saving ? "Saving…" : editingId ? "Update Counter" : "Add Counter"}
            </button>

            <button type="button" onClick={() => { setShowForm(false); resetForm(); }} className="rounded-lg font-bold transition-colors hover:bg-[#E8EAEE]" style={{ backgroundColor: "#FFFFFF", color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "13px 24px" }}>
              Cancel
            </button>
          </div>

          <p className="mt-4" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>
            Inactive counters are hidden from the website.
          </p>
        </form>
      )}

      {loading && <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>}

      {!loading && counters.length === 0 && (
        <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5">
          <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>No counters yet. Click Add Counter to create one.</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {counters.map((c) => (
          <div key={c._id} className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-black/5" style={{ borderLeft: `4px solid ${c.status === "Active" ? GOLD : "#E8EAEE"}` }}>
            <div className="flex items-start">
              <span className="font-bold" style={{ color: GOLD, fontFamily: "Roboto, sans-serif", fontSize: "34px", lineHeight: 1 }}>{c.number}</span>
              <span className="font-bold" style={{ color: GOLD, fontFamily: "Roboto, sans-serif", fontSize: "34px", lineHeight: 1 }}>{c.suffix}</span>
            </div>

            <p className="mt-2 font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "15px" }}>{c.title}</p>

            <div className="mt-3 flex flex-wrap gap-2">
              <span className="rounded-full px-3 py-[3px] font-bold" style={{ backgroundColor: c.status === "Active" ? "#C7F0DB" : "#FDECEC", color: NAVY, fontSize: "11px" }}>
                {c.status}
              </span>
              <span className="rounded-full px-3 py-[3px]" style={{ backgroundColor: "#EFF3FA", color: NAVY, fontSize: "11px" }}>Order: {c.displayOrder}</span>
            </div>

            <div className="mt-4 flex gap-2 border-t border-black/10 pt-4">
              <button type="button" onClick={() => startEdit(c)} className="flex flex-1 items-center justify-center gap-2 rounded-lg py-2 font-bold transition-colors hover:bg-[#010D14] hover:text-white" style={{ backgroundColor: "#EFF3FA", color: NAVY, fontFamily: "Roboto", fontSize: "13px" }}>
                <Pencil style={{ width: "0.9rem", height: "0.9rem" }} />
                Edit
              </button>

              <button type="button" onClick={() => remove(c)} title="Delete counter" className="grid h-[36px] w-[42px] place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-600 hover:text-white" style={{ backgroundColor: "#FDECEC" }}>
                <Trash2 style={{ width: "0.9rem", height: "0.9rem" }} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
