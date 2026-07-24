import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Upload, Link2, X } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

const NAVY = "#010D14";
const GOLD = "#FFB703";

const emptyForm = {
  photo: "",
  name: "",
  designation: "",
  department: "",
  employeeId: "",
  experience: "",
  qualification: "",
  specialization: "",
  skills: "",
  responsibilities: "",
  bio: "",
  email: "",
  phone: "",
  officeLocation: "",
  socialLink: "",
  joiningDate: "",
  displayOrder: 0,
  status: "Active",
  featured: false,
};

const labelStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "12px", letterSpacing: "1px" };
const inputClass =
  "w-full rounded-lg border border-black/10 px-4 py-3 outline-none transition-colors focus:border-[#FFB703]";
const inputStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "15px" };

function Field({ label, hint, children }) {
  return (
    <div>
      <label className="mb-2 block font-bold uppercase" style={labelStyle}>
        {label}
        {hint && (
          <span className="ml-2 font-normal normal-case" style={{ color: "#8A94A6", letterSpacing: 0 }}>{hint}</span>
        )}
      </label>
      {children}
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
      <h2 className="mb-6 font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "18px" }}>
        {title}
        <span className="mt-3 block rounded-full" style={{ width: "45px", height: "3px", backgroundColor: GOLD }} />
      </h2>
      {children}
    </div>
  );
}

export default function AdminTeamForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(isEdit);
  const [photoMode, setPhotoMode] = useState("url");
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef(null);

  // Designation Master — drives both dropdowns
  const [departments, setDepartments] = useState([]);
  const [allRoles, setAllRoles] = useState([]);

  useEffect(() => {
    api
      .get("/team/options")
      .then(({ data }) => {
        setDepartments(data.departments || []);
        setAllRoles(data.designations || []);
      })
      .catch((err) => setError(err.response?.data?.message || "Could not load the Designation Master"));
  }, []);

  useEffect(() => {
    if (!isEdit) return;

    api
      .get(`/team/${id}`)
      .then(({ data }) => {
        const m = data.member;
        setForm({
          ...emptyForm,
          ...m,
          skills: (m.skills || []).join("\n"),
          responsibilities: (m.responsibilities || []).join("\n"),
          joiningDate: m.joiningDate ? m.joiningDate.slice(0, 10) : "",
        });
      })
      .catch((err) => setError(err.response?.data?.message || "Could not load member"))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  // Only the roles that belong to the chosen department
  const rolesForDepartment = form.department ? allRoles.filter((r) => r.department === form.department) : [];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    // Switching department invalidates a role from the old one
    if (name === "department") {
      const stillValid = allRoles.some((r) => r.department === value && r.name === form.designation);
      setForm((f) => ({ ...f, department: value, designation: stillValid ? f.designation : "" }));
      return;
    }

    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    setUploading(true);

    const body = new FormData();
    body.append("image", file);

    try {
      const { data } = await api.post("/upload", body);
      setForm((f) => ({ ...f, photo: data.url }));
    } catch (err) {
      setError(err.response?.data?.message || "Could not upload image");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);

    try {
      if (isEdit) await api.put(`/team/${id}`, form);
      else await api.post("/team", form);
      navigate("/admin/team");
    } catch (err) {
      setError(err.response?.data?.message || "Could not save team member");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout title={isEdit ? "Edit Team Member" : "Add Team Member"}>
      {loading ? (
        <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {error && <div className="rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>}

          <Card title="Basic Details">
            {/* Profile photo — paste a URL or upload a file */}
            <div className="mb-5">
              <label className="mb-2 block font-bold uppercase" style={labelStyle}>Profile Photo</label>

              <div className="mb-3 inline-flex rounded-lg p-1" style={{ backgroundColor: "#EFF3FA" }}>
                {[
                  { key: "url", label: "Paste URL", icon: Link2 },
                  { key: "upload", label: "Upload File", icon: Upload },
                ].map(({ key, label, icon: Icon }) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPhotoMode(key)}
                    className="flex items-center gap-2 rounded-md transition-colors duration-200"
                    style={{
                      backgroundColor: photoMode === key ? GOLD : "transparent",
                      color: NAVY,
                      fontFamily: "Roboto",
                      fontSize: "13px",
                      fontWeight: photoMode === key ? 700 : 500,
                      padding: "8px 16px",
                    }}
                  >
                    <Icon style={{ width: "0.9rem", height: "0.9rem" }} />
                    {label}
                  </button>
                ))}
              </div>

              {photoMode === "url" ? (
                <input name="photo" value={form.photo} onChange={handleChange} placeholder="https://…/photo.jpg" className={inputClass} style={inputStyle} />
              ) : (
                <div>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    onChange={handleUpload}
                    disabled={uploading}
                    className="w-full cursor-pointer rounded-lg border border-dashed border-black/20 px-4 py-3 file:mr-4 file:cursor-pointer file:rounded-md file:border-0 file:bg-[#010D14] file:px-4 file:py-2 file:text-white"
                    style={inputStyle}
                  />
                  <p className="mt-2" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>
                    {uploading ? "Uploading…" : "JPG, PNG, WEBP or GIF · max 5 MB"}
                  </p>
                </div>
              )}

              {form.photo && (
                <div className="mt-4 flex items-center gap-4">
                  <img src={form.photo} alt="Preview" className="h-[110px] w-[110px] rounded-lg object-cover ring-1 ring-black/10" />
                  <div className="min-w-0">
                    <p className="break-all" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>{form.photo}</p>
                    <button
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, photo: "" }))}
                      className="mt-2 flex items-center gap-1 rounded-md px-3 py-1 text-red-600 transition-colors hover:bg-red-600 hover:text-white"
                      style={{ backgroundColor: "#FDECEC", fontFamily: "Roboto", fontSize: "12px" }}
                    >
                      <X style={{ width: "0.8rem", height: "0.8rem" }} />
                      Remove
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field label="Full Name">
                <input name="name" value={form.name} onChange={handleChange} required placeholder="Manish Jha" className={inputClass} style={inputStyle} />
              </Field>

              {/* Department first — it decides which roles are offered */}
              <Field label="Department">
                <select name="department" value={form.department} onChange={handleChange} required className={inputClass} style={inputStyle}>
                  <option value="">— Select department —</option>
                  {departments.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </Field>

              <Field label="Designation (Role)" hint={form.department ? `${rolesForDepartment.length} roles` : "select a department first"}>
                <select
                  name="designation"
                  value={form.designation}
                  onChange={handleChange}
                  required
                  disabled={!form.department}
                  className={`${inputClass} disabled:cursor-not-allowed disabled:bg-[#EFF3FA] disabled:text-[#8A94A6]`}
                  style={inputStyle}
                >
                  <option value="">{form.department ? "— Select role —" : "— Select department first —"}</option>
                  {rolesForDepartment.map((r) => (
                    <option key={r._id} value={r.name}>{r.name}</option>
                  ))}
                </select>

                {form.department && rolesForDepartment.length === 0 && (
                  <p className="mt-2" style={{ color: "#C0392B", fontFamily: "Roboto", fontSize: "12px" }}>
                    No roles in this department yet — add one in the Designation Master.
                  </p>
                )}
              </Field>

              <Field label="Employee ID" hint="optional">
                <input name="employeeId" value={form.employeeId} onChange={handleChange} placeholder="EMP-001" className={inputClass} style={inputStyle} />
              </Field>

              <Field label="Joining Date">
                <input type="date" name="joiningDate" value={form.joiningDate} onChange={handleChange} className={inputClass} style={inputStyle} />
              </Field>
            </div>
          </Card>

          <Card title="Professional Details">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field label="Experience">
                <input name="experience" value={form.experience} onChange={handleChange} placeholder="10+ Years in Road & Civil Infrastructure" className={inputClass} style={inputStyle} />
              </Field>

              <Field label="Qualification">
                <input name="qualification" value={form.qualification} onChange={handleChange} placeholder="B.E. Civil Engineering" className={inputClass} style={inputStyle} />
              </Field>

              <div className="md:col-span-2">
                <Field label="Specialization">
                  <input name="specialization" value={form.specialization} onChange={handleChange} placeholder="Concrete & Bituminous Roads" className={inputClass} style={inputStyle} />
                </Field>
              </div>

              <Field label="Skills" hint="one per line">
                <textarea name="skills" value={form.skills} onChange={handleChange} rows={6} placeholder={"Project Planning\nSite Execution\nQuality Control"} className={inputClass} style={inputStyle} />
              </Field>

              <Field label="Responsibilities" hint="one per line">
                <textarea name="responsibilities" value={form.responsibilities} onChange={handleChange} rows={6} placeholder={"Planning and execution of projects\nCoordinating site engineers"} className={inputClass} style={inputStyle} />
              </Field>

              <div className="md:col-span-2">
                <Field label="About / Bio">
                  <textarea name="bio" value={form.bio} onChange={handleChange} rows={4} placeholder="A short professional message shown on the team page…" className={inputClass} style={inputStyle} />
                </Field>
              </div>
            </div>
          </Card>

          <Card title="Contact Information">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field label="Email">
                <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="example@gmail.com" className={inputClass} style={inputStyle} />
              </Field>

              <Field label="Phone Number">
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="9876543210" className={inputClass} style={inputStyle} />
              </Field>

              <Field label="Office Location">
                <input name="officeLocation" value={form.officeLocation} onChange={handleChange} placeholder="Kolkata, West Bengal" className={inputClass} style={inputStyle} />
              </Field>

              <Field label="LinkedIn / Social Link" hint="optional">
                <input name="socialLink" value={form.socialLink} onChange={handleChange} placeholder="https://linkedin.com/in/…" className={inputClass} style={inputStyle} />
              </Field>
            </div>
          </Card>

          <Card title="Display Settings">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              <Field label="Display Order" hint="lower shows first">
                <input type="number" name="displayOrder" value={form.displayOrder} onChange={handleChange} className={inputClass} style={inputStyle} />
              </Field>

              <Field label="Status">
                <select name="status" value={form.status} onChange={handleChange} className={inputClass} style={inputStyle}>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </Field>

              <Field label="Featured Member">
                <label className="flex cursor-pointer items-center gap-3 rounded-lg px-4 py-3" style={{ backgroundColor: "#EFF3FA" }}>
                  <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange} className="h-[18px] w-[18px] accent-[#FFB703]" />
                  <span style={{ color: NAVY, fontFamily: "Roboto", fontSize: "15px" }}>{form.featured ? "Yes" : "No"}</span>
                </label>
              </Field>
            </div>

            <p className="mt-4" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "13px" }}>
              Inactive members are hidden from the website team pages.
            </p>
          </Card>

          <div className="flex flex-wrap gap-3">
            <button type="submit" disabled={saving} className="rounded-lg font-bold uppercase transition-all duration-300 hover:bg-[#010D14] hover:text-white disabled:cursor-not-allowed disabled:opacity-60" style={{ backgroundColor: GOLD, color: NAVY, fontFamily: "Roboto", fontSize: "15px", padding: "14px 40px" }}>
              {saving ? "Saving…" : isEdit ? "Update Member" : "Add Member"}
            </button>

            <button type="button" onClick={() => navigate("/admin/team")} className="rounded-lg font-bold uppercase transition-colors hover:bg-[#E8EAEE]" style={{ backgroundColor: "#FFFFFF", color: NAVY, fontFamily: "Roboto", fontSize: "15px", padding: "14px 40px" }}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </AdminLayout>
  );
}
