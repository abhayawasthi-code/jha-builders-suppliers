import { useEffect, useRef, useState } from "react";
import { Search, Plus, X, Pencil, Trash2, User, Image as ImageIcon, FileText, KeyRound, Copy } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

const NAVY = "#010D14";
const INDIGO = "#4F46E5";

const emptyForm = {
  photo: "",
  aadhaarFront: "",
  aadhaarBack: "",
  name: "",
  workerId: "",
  email: "",
  role: "",
  phone: "",
  aadhaarNumber: "",
  emergencyContact: "",
  bankIfsc: "",
  bankAccount: "",
  salaryType: "",
  salaryAmount: "",
  username: "",
  status: "Active",
};

const inputClass =
  "w-full rounded-lg border border-black/10 px-3 py-2.5 outline-none transition-colors focus:border-[#4F46E5]";
const inputStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "14px" };
const labelStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "13px", fontWeight: 700 };

// Red border once a field is known to be wrong
const fieldClass = (error) =>
  `w-full rounded-lg border px-3 py-2.5 outline-none transition-colors ${
    error ? "border-red-500 focus:border-red-500" : "border-black/10 focus:border-[#4F46E5]"
  }`;

function Field({ label, required, hint, error, children }) {
  return (
    <div>
      <label className="mb-2 block" style={labelStyle}>
        {label}
        {required && <span style={{ color: "#DC2626" }}> *</span>}
      </label>
      {children}
      {error ? (
        <p className="mt-1" style={{ color: "#DC2626", fontFamily: "Roboto", fontSize: "11px" }}>{error}</p>
      ) : (
        hint && <p className="mt-1" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "11px" }}>{hint}</p>
      )}
    </div>
  );
}

/* Same rules the server enforces — shown live as the admin types */
const cleanPhone = (v = "") => {
  let d = String(v).replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return d;
};

const looksNumeric = (v) => /^[+\d\s()-]+$/.test(String(v).trim());

const phoneError = (v, required) => {
  if (!v?.trim()) return required ? "Mobile number is required" : "";
  if (!looksNumeric(v)) return "Digits only";
  return /^[6-9]\d{9}$/.test(cleanPhone(v)) ? "" : "Must be 10 digits starting with 6, 7, 8 or 9";
};

const ifscError = (v) => {
  if (!v?.trim()) return "";
  return /^[A-Z]{4}0[A-Z0-9]{6}$/.test(v.replace(/\s/g, "").toUpperCase())
    ? ""
    : "Format: SBIN0001234 — 4 letters, a 0, then 6 characters";
};

const accountError = (v) => {
  if (!v?.trim()) return "";
  if (!looksNumeric(v)) return "Digits only";
  return /^\d{9,18}$/.test(v.replace(/\D/g, "")) ? "" : "Must be 9 to 18 digits";
};

const aadhaarError = (v, required) => {
  if (!v?.trim()) return required ? "Aadhaar number is required" : "";
  return /^\d{12}$/.test(v.replace(/\D/g, "")) ? "" : "Must be exactly 12 digits";
};

export default function AdminWorkers() {
  const [workers, setWorkers] = useState([]);
  const [total, setTotal] = useState(0);
  const [options, setOptions] = useState({ roles: [], salaryTypes: [] });
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [touched, setTouched] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState("");
  const [credentials, setCredentials] = useState(null);

  const photoRef = useRef(null);
  const frontRef = useRef(null);
  const backRef = useRef(null);

  const load = async () => {
    try {
      const { data } = await api.get("/workers");
      setWorkers(data.workers);
      setTotal(data.total);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load workers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    api.get("/workers/options").then(({ data }) => setOptions(data)).catch(() => {});
  }, []);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const uploadTo = async (field, file, ref) => {
    if (!file) return;
    setError("");
    setUploading(field);

    const body = new FormData();
    body.append("image", file);

    try {
      const { data } = await api.post("/upload", body);
      setForm((f) => ({ ...f, [field]: data.url }));
    } catch (err) {
      setError(err.response?.data?.message || "Could not upload file");
    } finally {
      setUploading("");
      if (ref?.current) ref.current.value = "";
    }
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setTouched({});
  };

  const startEdit = (w) => {
    setEditingId(w._id);
    setForm({
      photo: w.photo || "",
      aadhaarFront: w.aadhaarFront || "",
      aadhaarBack: w.aadhaarBack || "",
      name: w.name,
      workerId: w.workerId,
      email: w.email,
      role: w.role,
      phone: w.phone,
      // Full Aadhaar never leaves the server — must be re-entered to change it
      aadhaarNumber: "",
      emergencyContact: w.emergencyContact || "",
      bankIfsc: w.bankIfsc || "",
      bankAccount: w.bankAccount || "",
      salaryType: w.salaryType || "",
      salaryAmount: w.salaryAmount || "",
      username: w.username || "",
      status: w.status,
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setCredentials(null);

    const problems = [
      phoneError(form.phone, true),
      aadhaarError(form.aadhaarNumber, !editingId),
      phoneError(form.emergencyContact, false),
      ifscError(form.bankIfsc),
      accountError(form.bankAccount),
    ].filter(Boolean);

    if (problems.length) {
      setTouched({ phone: true, aadhaarNumber: true, emergencyContact: true, bankIfsc: true, bankAccount: true });
      setError(problems[0]);
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        await api.put(`/workers/${editingId}`, form);
      } else {
        const { data } = await api.post("/workers", form);
        setCredentials(data.credentials);
      }
      resetForm();
      setShowForm(false);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save worker");
    } finally {
      setSaving(false);
    }
  };

  const resetPassword = async (w) => {
    if (!window.confirm(`Issue a new password for ${w.name}?`)) return;
    setError("");

    try {
      const { data } = await api.post(`/workers/${w._id}/reset-password`);
      setCredentials(data.credentials);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(err.response?.data?.message || "Could not reset password");
    }
  };

  const remove = async (w) => {
    if (!window.confirm(`Delete worker "${w.name}"?`)) return;
    try {
      await api.delete(`/workers/${w._id}`);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete worker");
    }
  };

  const visible = workers.filter((w) =>
    search.trim() ? [w.name, w.workerId, w.email, w.phone].join(" ").toLowerCase().includes(search.trim().toLowerCase()) : true
  );

  return (
    <AdminLayout title="Add Worker">
      {/* Credentials banner — the only time the password is visible */}
      {credentials && (
        <div className="mb-6 rounded-xl bg-green-50 p-5 ring-1 ring-green-200">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-bold" style={{ color: "#166534", fontFamily: "Roboto", fontSize: "15px" }}>
                Login details — copy these now, they will not be shown again
              </p>
              <p className="mt-2" style={{ color: "#166534", fontFamily: "Roboto", fontSize: "14px" }}>
                Username: <strong>{credentials.username}</strong>
                <span className="mx-3">·</span>
                Password: <strong>{credentials.password}</strong>
              </p>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => navigator.clipboard?.writeText(`Username: ${credentials.username}\nPassword: ${credentials.password}`)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 font-bold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: "#16A34A", fontFamily: "Roboto", fontSize: "12px" }}
              >
                <Copy style={{ width: "0.8rem", height: "0.8rem" }} />
                Copy
              </button>
              <button type="button" onClick={() => setCredentials(null)} className="grid h-[34px] w-[34px] place-items-center rounded-lg" style={{ backgroundColor: "#DCFCE7", color: "#166534" }}>
                <X style={{ width: "0.9rem", height: "0.9rem" }} />
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <p style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "15px" }}>
          Total Workers: <strong style={{ color: NAVY }}>{total}</strong>
        </p>

        <div className="relative ml-auto min-w-[240px] flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" style={{ width: "1rem", height: "1rem", color: "#8A94A6" }} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search worker…" className="w-full rounded-full border border-black/10 bg-white py-3 pl-11 pr-4 outline-none transition-colors focus:border-[#4F46E5]" style={inputStyle} />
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
          {showForm ? "Close Form" : "Add Worker"}
        </button>
      </div>

      {error && <div className="mb-6 rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-8 rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
          <h2 className="border-b border-black/10 pb-4 font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "19px" }}>
            {editingId ? "Worker Details Edit Karein" : "Naya Worker Jodein"}
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
            {/* Left: photo + documents */}
            <div className="rounded-xl border border-black/10 p-5">
              <p className="text-center" style={labelStyle}>Worker Photo</p>

              <div className="mt-4 flex flex-col items-center">
                {form.photo ? (
                  <img src={form.photo} alt="Worker" className="h-[130px] w-[130px] rounded-full object-cover ring-1 ring-black/10" />
                ) : (
                  <span className="grid h-[130px] w-[130px] place-items-center rounded-full" style={{ backgroundColor: "#E8EAEE" }}>
                    <User style={{ width: "2.5rem", height: "2.5rem", color: "#9AA3AF" }} />
                  </span>
                )}

                <input ref={photoRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => uploadTo("photo", e.target.files?.[0], photoRef)} />
                <button type="button" onClick={() => photoRef.current?.click()} className="mt-3 flex items-center gap-2 rounded-lg px-4 py-2 font-bold transition-colors hover:bg-[#E0E7FF]" style={{ backgroundColor: "#EEF2FF", color: INDIGO, fontFamily: "Roboto", fontSize: "13px" }}>
                  <ImageIcon style={{ width: "0.9rem", height: "0.9rem" }} />
                  {uploading === "photo" ? "Uploading…" : "Choose Photo"}
                </button>
              </div>

              {[
                { key: "aadhaarFront", label: "Aadhaar Front", ref: frontRef },
                { key: "aadhaarBack", label: "Aadhaar Back", ref: backRef },
              ].map(({ key, label, ref }) => (
                <div key={key} className="mt-5">
                  <label className="mb-2 block" style={labelStyle}>
                    {label} <span style={{ color: "#DC2626" }}>*</span>
                  </label>

                  <input
                    ref={ref}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="w-full cursor-pointer rounded-lg border border-black/10 px-3 py-2 file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-[#EEF2FF] file:px-3 file:py-1 file:text-[#4F46E5]"
                    style={{ ...inputStyle, fontSize: "12px" }}
                    onChange={(e) => uploadTo(key, e.target.files?.[0], ref)}
                  />

                  {form[key] && (
                    <div className="mt-2 flex items-center gap-2">
                      <img src={form[key]} alt={label} className="h-[42px] w-[68px] rounded object-cover ring-1 ring-black/10" />
                      <span style={{ color: "#16A34A", fontFamily: "Roboto", fontSize: "11px" }}>{uploading === key ? "Uploading…" : "Uploaded"}</span>
                      <button type="button" onClick={() => setForm((f) => ({ ...f, [key]: "" }))} className="ml-auto text-red-600" title="Remove">
                        <X style={{ width: "0.8rem", height: "0.8rem" }} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Right: fields */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field label="Worker Naam" required>
                <input name="name" value={form.name} onChange={handleChange} required placeholder="Pura Naam" className={inputClass} style={inputStyle} />
              </Field>

              <Field label="Worker ID">
                <input
                  name="workerId"
                  value={form.workerId}
                  onChange={handleChange}
                  disabled={!editingId}
                  placeholder="Auto (W001, W002 …)"
                  className={`${inputClass} disabled:cursor-not-allowed disabled:bg-[#EFF3FA] disabled:text-[#8A94A6]`}
                  style={inputStyle}
                />
                {!editingId && <p className="mt-1" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "11px" }}>Generated automatically when you save.</p>}
              </Field>

              <Field label="Worker Email" required>
                <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="worker@example.com" className={inputClass} style={inputStyle} />
              </Field>

              <Field label="Role" required>
                <select name="role" value={form.role} onChange={handleChange} required className={inputClass} style={inputStyle}>
                  <option value="">Mistry / Mazdoor / Helper</option>
                  {options.roles.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </Field>

              <Field label="Personal Contact No." required hint="10 digits, e.g. 9876543210" error={touched.phone && phoneError(form.phone, true)}>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                  required
                  inputMode="numeric"
                  maxLength={13}
                  placeholder="Mobile Number"
                  className={fieldClass(touched.phone && phoneError(form.phone, true))}
                  style={inputStyle}
                />
              </Field>

              <Field label="Aadhar Card No. (12 Digits)" required={!editingId} error={touched.aadhaarNumber && aadhaarError(form.aadhaarNumber, !editingId)}>
                <input
                  name="aadhaarNumber"
                  value={form.aadhaarNumber}
                  onChange={handleChange}
                  onBlur={() => setTouched((t) => ({ ...t, aadhaarNumber: true }))}
                  required={!editingId}
                  inputMode="numeric"
                  maxLength={12}
                  placeholder={editingId ? "Re-enter to change" : "Aadhar Card (12 Digits)"}
                  className={fieldClass(touched.aadhaarNumber && aadhaarError(form.aadhaarNumber, !editingId))}
                  style={inputStyle}
                />
              </Field>

              <Field label="Emergency Contact No." error={touched.emergencyContact && phoneError(form.emergencyContact, false)}>
                <input
                  name="emergencyContact"
                  value={form.emergencyContact}
                  onChange={handleChange}
                  onBlur={() => setTouched((t) => ({ ...t, emergencyContact: true }))}
                  inputMode="numeric"
                  maxLength={13}
                  placeholder="other Emergency contact"
                  className={fieldClass(touched.emergencyContact && phoneError(form.emergencyContact, false))}
                  style={inputStyle}
                />
              </Field>

              <Field label="Bank IFSC Code" hint="e.g. SBIN0001234" error={touched.bankIfsc && ifscError(form.bankIfsc)}>
                <input
                  name="bankIfsc"
                  value={form.bankIfsc}
                  onChange={(e) => setForm((f) => ({ ...f, bankIfsc: e.target.value.toUpperCase() }))}
                  onBlur={() => setTouched((t) => ({ ...t, bankIfsc: true }))}
                  maxLength={11}
                  placeholder="IFSC Code"
                  className={fieldClass(touched.bankIfsc && ifscError(form.bankIfsc))}
                  style={inputStyle}
                />
              </Field>

              <Field label="Bank Account Number" hint="9 to 18 digits" error={touched.bankAccount && accountError(form.bankAccount)}>
                <input
                  name="bankAccount"
                  value={form.bankAccount}
                  onChange={handleChange}
                  onBlur={() => setTouched((t) => ({ ...t, bankAccount: true }))}
                  inputMode="numeric"
                  maxLength={18}
                  placeholder="Account Number"
                  className={fieldClass(touched.bankAccount && accountError(form.bankAccount))}
                  style={inputStyle}
                />
              </Field>

              <Field label="Salary Type">
                <select name="salaryType" value={form.salaryType} onChange={handleChange} className={inputClass} style={inputStyle}>
                  <option value="">-- Select Salary Type --</option>
                  {options.salaryTypes.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </Field>

              <Field label="Salary Amount">
                <input type="number" min="0" name="salaryAmount" value={form.salaryAmount} onChange={handleChange} placeholder="Rakam (Amount)" className={inputClass} style={inputStyle} />
              </Field>

              <Field label="Username">
                <input name="username" value={form.username} onChange={handleChange} placeholder="Defaults to the Worker ID" className={inputClass} style={inputStyle} />
              </Field>

              <Field label="Status">
                <select name="status" value={form.status} onChange={handleChange} className={inputClass} style={inputStyle}>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </Field>
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button type="button" onClick={() => { setShowForm(false); resetForm(); }} className="rounded-lg font-bold transition-colors hover:bg-[#E8EAEE]" style={{ backgroundColor: "#FFFFFF", color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "12px 28px" }}>
              Cancel
            </button>

            <button type="submit" disabled={saving} className="rounded-full font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-60" style={{ backgroundColor: INDIGO, fontFamily: "Roboto", fontSize: "14px", padding: "12px 32px" }}>
              {saving ? "Saving…" : editingId ? "Update Worker" : "Save Worker"}
            </button>
          </div>
        </form>
      )}

      {loading && <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>}

      {!loading && visible.length === 0 && (
        <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5">
          <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>
            {workers.length === 0 ? "No workers yet. Click Add Worker to create the first one." : "No workers match this search."}
          </p>
        </div>
      )}

      {visible.length > 0 && (
        <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-black/5">
          <table className="w-full min-w-[1000px] border-collapse">
            <thead>
              <tr style={{ backgroundColor: "#EFF3FA" }}>
                {["Profile", "Name", "Worker ID", "Email", "Phone", "Aadhaar", "Username", "Docs", "Actions"].map((h) => (
                  <th key={h} className="text-left" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "12px", fontWeight: 700, letterSpacing: "1px", padding: "14px 18px", textTransform: "uppercase" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map((w) => (
                <tr key={w._id} className="border-t border-black/5">
                  <td style={{ padding: "12px 18px" }}>
                    {w.photo ? (
                      <img src={w.photo} alt={w.name} className="h-[38px] w-[38px] rounded-full object-cover" />
                    ) : (
                      <span className="grid h-[38px] w-[38px] place-items-center rounded-full" style={{ backgroundColor: "#E8EAEE" }}>
                        <User style={{ width: "1rem", height: "1rem", color: "#9AA3AF" }} />
                      </span>
                    )}
                  </td>
                  <td style={{ padding: "12px 18px" }}>
                    <span style={{ color: NAVY, fontFamily: "Roboto", fontSize: "14px", fontWeight: 700 }}>{w.name}</span>
                    <br />
                    <span style={{ color: "#8A94A6", fontSize: "12px" }}>{w.role}</span>
                  </td>
                  <td style={{ padding: "12px 18px", color: NAVY, fontFamily: "Roboto", fontSize: "13px" }}>{w.workerId}</td>
                  <td style={{ padding: "12px 18px", color: "#5A6472", fontFamily: "Roboto", fontSize: "13px" }}>{w.email}</td>
                  <td style={{ padding: "12px 18px", color: "#5A6472", fontFamily: "Roboto", fontSize: "13px" }}>{w.phone}</td>
                  <td style={{ padding: "12px 18px", color: "#5A6472", fontFamily: "Roboto", fontSize: "13px" }}>{w.aadhaarMasked}</td>
                  <td style={{ padding: "12px 18px", color: "#5A6472", fontFamily: "Roboto", fontSize: "13px" }}>{w.username || "—"}</td>
                  <td style={{ padding: "12px 18px" }}>
                    <div className="flex gap-2">
                      {[
                        { url: w.aadhaarFront, label: "Front" },
                        { url: w.aadhaarBack, label: "Back" },
                      ].map(({ url, label }) =>
                        url ? (
                          <a key={label} href={url} target="_blank" rel="noopener noreferrer" title={`Aadhaar ${label}`} className="grid h-[30px] w-[30px] place-items-center rounded-md transition-colors hover:bg-[#010D14] hover:text-white" style={{ backgroundColor: "#EFF3FA", color: NAVY }}>
                            <FileText style={{ width: "0.8rem", height: "0.8rem" }} />
                          </a>
                        ) : (
                          <span key={label} style={{ color: "#C9CFD8", fontSize: "12px" }}>—</span>
                        )
                      )}
                    </div>
                  </td>
                  <td style={{ padding: "12px 18px" }}>
                    <div className="flex justify-end gap-2">
                      <button type="button" onClick={() => resetPassword(w)} title="Issue a new password" className="grid h-[32px] w-[32px] place-items-center rounded-lg transition-colors hover:bg-[#4F46E5] hover:text-white" style={{ backgroundColor: "#EEF2FF", color: INDIGO }}>
                        <KeyRound style={{ width: "0.8rem", height: "0.8rem" }} />
                      </button>

                      <button type="button" onClick={() => startEdit(w)} title="Edit worker" className="grid h-[32px] w-[32px] place-items-center rounded-lg transition-colors hover:bg-[#010D14] hover:text-white" style={{ backgroundColor: "#EFF3FA", color: NAVY }}>
                        <Pencil style={{ width: "0.8rem", height: "0.8rem" }} />
                      </button>

                      <button type="button" onClick={() => remove(w)} title="Delete worker" className="grid h-[32px] w-[32px] place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-600 hover:text-white" style={{ backgroundColor: "#FDECEC" }}>
                        <Trash2 style={{ width: "0.8rem", height: "0.8rem" }} />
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
