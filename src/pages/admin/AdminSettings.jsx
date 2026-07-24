import { useEffect, useState } from "react";
import {
  Settings as SettingsIcon,
  Building2,
  MapPin,
  Share2,
  Calculator,
  Lock,
  Save,
  Eye,
  EyeOff,
  ShieldCheck,
} from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

const NAVY = "#010D14";
const GOLD = "#FFB703";

const inputClass =
  "w-full rounded-lg border border-black/10 px-3 py-2.5 outline-none transition-colors focus:border-[#FFB703]";
const inputStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "14px" };
const labelStyle = { color: NAVY, fontFamily: "Roboto", fontSize: "13px", fontWeight: 700 };

const emptyOffice = { label: "", address: "", phone: "", email: "" };

const emptyForm = {
  companyName: "",
  tagline: "",
  logo: "",
  whatsappNumber: "",
  showTeamInNavbar: true,
  adminEmail: "",
  constructionOffice: { ...emptyOffice },
  registeredOffice: { ...emptyOffice },
  social: { facebook: "", instagram: "", linkedin: "", youtube: "", twitter: "" },
  payroll: { hoursPerDay: 8, workingDaysPerMonth: 26 },
};

const emptyPassword = { currentPassword: "", newPassword: "", confirmPassword: "" };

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

function Panel({ icon: Icon, title, children }) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
      <h2 className="mb-6 flex items-center gap-2 font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "18px" }}>
        <Icon style={{ width: "1rem", height: "1rem", color: GOLD }} />
        {title}
      </h2>
      {children}
    </div>
  );
}

// A pill switch — used for the site toggles
function Toggle({ checked, onChange, title, hint }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-4 rounded-lg p-4 text-left transition-colors"
      style={{ backgroundColor: "#EFF3FA" }}
    >
      <span className="min-w-0">
        <span className="block font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "14px" }}>{title}</span>
        {hint && <span className="mt-1 block" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>{hint}</span>}
      </span>
      <span
        className="relative h-[26px] w-[48px] flex-shrink-0 rounded-full transition-colors duration-300"
        style={{ backgroundColor: checked ? GOLD : "#C9CFD8" }}
      >
        <span
          className="absolute top-[3px] h-[20px] w-[20px] rounded-full bg-white transition-all duration-300"
          style={{ left: checked ? "25px" : "3px" }}
        />
      </span>
    </button>
  );
}

export default function AdminSettings() {
  const [form, setForm] = useState(emptyForm);
  const [pwd, setPwd] = useState(emptyPassword);
  const [showPwd, setShowPwd] = useState(false);
  const [publicPreview, setPublicPreview] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pwdError, setPwdError] = useState("");
  const [pwdNotice, setPwdNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [changing, setChanging] = useState(false);

  const load = async () => {
    try {
      const { data } = await api.get("/settings/admin");
      const s = data.settings || {};
      // The password hash is never sent by the API and can never be shown
      setForm({
        companyName: s.companyName || "",
        tagline: s.tagline || "",
        logo: s.logo || "",
        whatsappNumber: s.whatsappNumber || "",
        showTeamInNavbar: s.showTeamInNavbar !== false,
        adminEmail: s.adminEmail || "",
        constructionOffice: { ...emptyOffice, ...(s.constructionOffice || {}) },
        registeredOffice: { ...emptyOffice, ...(s.registeredOffice || {}) },
        social: { ...emptyForm.social, ...(s.social || {}) },
        payroll: { ...emptyForm.payroll, ...(s.payroll || {}) },
      });
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Could not load the settings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    api.get("/settings").then(({ data }) => setPublicPreview(data.settings)).catch(() => {});
  }, []);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleGroup = (group) => (e) =>
    setForm((f) => ({ ...f, [group]: { ...f[group], [e.target.name]: e.target.value } }));

  const handlePwdChange = (e) => setPwd((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setNotice("");
    setSaving(true);

    try {
      const { data } = await api.put("/settings", {
        ...form,
        payroll: {
          hoursPerDay: Number(form.payroll.hoursPerDay),
          workingDaysPerMonth: Number(form.payroll.workingDaysPerMonth),
        },
      });
      setNotice(data.message || "Settings saved");
      api.get("/settings").then((r) => setPublicPreview(r.data.settings)).catch(() => {});
    } catch (err) {
      setError(err.response?.data?.message || "Could not save the settings");
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPwdError("");
    setPwdNotice("");

    if (pwd.newPassword.length < 6) {
      setPwdError("New password must be at least 6 characters");
      return;
    }

    if (pwd.newPassword !== pwd.confirmPassword) {
      setPwdError("New passwords do not match");
      return;
    }

    setChanging(true);
    try {
      const { data } = await api.post("/settings/password", pwd);
      setPwdNotice(data.message || "Password changed");
      setPwd(emptyPassword);
    } catch (err) {
      setPwdError(err.response?.data?.message || "Could not change the password");
    } finally {
      setChanging(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout title="Settings">
        <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="Settings">
      {error && <div className="mb-5 rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>}
      {notice && <div className="mb-5 rounded-xl bg-green-50 p-4 text-green-800 ring-1 ring-green-200">{notice}</div>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Panel icon={Building2} title="Company Details">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            <Field label="Company Name" required>
              <input name="companyName" value={form.companyName} onChange={handleChange} required placeholder="e.g. JHA P & Company" className={inputClass} style={inputStyle} />
            </Field>

            <Field label="Tagline">
              <input name="tagline" value={form.tagline} onChange={handleChange} placeholder="e.g. Building infrastructure that lasts" className={inputClass} style={inputStyle} />
            </Field>

            <Field label="Logo Path">
              <input name="logo" value={form.logo} onChange={handleChange} placeholder="/images/logo.png" className={inputClass} style={inputStyle} />
            </Field>

            <Field label="WhatsApp Number">
              <input name="whatsappNumber" value={form.whatsappNumber} onChange={handleChange} placeholder="e.g. 919547482059" className={inputClass} style={inputStyle} />
              <p className="mt-1" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "11px" }}>
                With country code and no spaces — used by the floating chat button.
              </p>
            </Field>
          </div>
        </Panel>

        <Panel icon={SettingsIcon} title="Website Toggles">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Toggle
              checked={form.showTeamInNavbar}
              onChange={(v) => setForm((f) => ({ ...f, showTeamInNavbar: v }))}
              title="Show Team in Navbar"
              hint="Turn the Team menu on the public website on or off."
            />
          </div>
        </Panel>

        {[
          { key: "constructionOffice", title: "Construction Office" },
          { key: "registeredOffice", title: "Registered Office" },
        ].map((office) => (
          <Panel key={office.key} icon={MapPin} title={office.title}>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
              <Field label="Label">
                <input name="label" value={form[office.key].label} onChange={handleGroup(office.key)} placeholder={office.title} className={inputClass} style={inputStyle} />
              </Field>

              <Field label="Phone">
                <input name="phone" value={form[office.key].phone} onChange={handleGroup(office.key)} placeholder="e.g. 9547482059" className={inputClass} style={inputStyle} />
              </Field>

              <Field label="Email">
                <input type="email" name="email" value={form[office.key].email} onChange={handleGroup(office.key)} placeholder="office@example.com" className={inputClass} style={inputStyle} />
              </Field>

              <div className="md:col-span-2 xl:col-span-4">
                <Field label="Address">
                  <textarea name="address" value={form[office.key].address} onChange={handleGroup(office.key)} rows={2} placeholder="Full postal address…" className={inputClass} style={inputStyle} />
                </Field>
              </div>
            </div>
          </Panel>
        ))}

        <Panel icon={Share2} title="Social Links">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {["facebook", "instagram", "linkedin", "youtube", "twitter"].map((k) => (
              <Field key={k} label={k.charAt(0).toUpperCase() + k.slice(1)}>
                <input name={k} value={form.social[k]} onChange={handleGroup("social")} placeholder="https://…" className={inputClass} style={inputStyle} />
              </Field>
            ))}
          </div>
        </Panel>

        <Panel icon={Calculator} title="Payroll Basis">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            <Field label="Hours Per Day">
              <input type="number" min="1" max="24" name="hoursPerDay" value={form.payroll.hoursPerDay} onChange={handleGroup("payroll")} className={inputClass} style={inputStyle} />
            </Field>

            <Field label="Working Days Per Month">
              <input type="number" min="1" max="31" name="workingDaysPerMonth" value={form.payroll.workingDaysPerMonth} onChange={handleGroup("payroll")} className={inputClass} style={inputStyle} />
            </Field>
          </div>
          <p className="mt-3" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>
            Used to work out an hourly overtime rate from a daily wage.
          </p>
        </Panel>

        <Panel icon={ShieldCheck} title="Admin Login Email">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Field label="Admin Email">
              <input type="email" name="adminEmail" value={form.adminEmail} onChange={handleChange} placeholder="admin@example.com" className={inputClass} style={inputStyle} />
              <p className="mt-1" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "11px" }}>
                Changing the login email does not need the password.
              </p>
            </Field>
          </div>
        </Panel>

        <div className="flex flex-wrap gap-3">
          <button type="submit" disabled={saving} className="flex items-center gap-2 rounded-lg font-bold uppercase transition-all duration-300 hover:bg-[#010D14] hover:text-white disabled:opacity-60" style={{ backgroundColor: GOLD, color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "13px 30px" }}>
            <Save style={{ width: "1rem", height: "1rem" }} />
            {saving ? "Saving…" : "Save Settings"}
          </button>

          <button type="button" onClick={load} className="rounded-lg font-bold transition-colors hover:bg-[#E8EAEE]" style={{ backgroundColor: "#FFFFFF", color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "13px 24px" }}>
            Reset
          </button>
        </div>
      </form>

      {/* CHANGE PASSWORD */}
      <div className="mt-5">
        <Panel icon={Lock} title="Change Admin Password">
          <div className="mb-5 rounded-lg p-4" style={{ backgroundColor: "#FFFBEB" }}>
            <p style={{ color: "#92400E", fontFamily: "Roboto", fontSize: "12px" }}>
              Your current password is stored hashed and can never be shown here. Enter it below to set a new one.
            </p>
          </div>

          {pwdError && <div className="mb-5 rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{pwdError}</div>}
          {pwdNotice && <div className="mb-5 rounded-xl bg-green-50 p-4 text-green-800 ring-1 ring-green-200">{pwdNotice}</div>}

          <form onSubmit={handlePasswordSubmit}>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              <Field label="Current Password" required>
                <input type={showPwd ? "text" : "password"} name="currentPassword" value={pwd.currentPassword} onChange={handlePwdChange} required autoComplete="current-password" placeholder="Your password right now" className={inputClass} style={inputStyle} />
              </Field>

              <Field label="New Password" required>
                <input type={showPwd ? "text" : "password"} name="newPassword" value={pwd.newPassword} onChange={handlePwdChange} required minLength={6} autoComplete="new-password" placeholder="At least 6 characters" className={inputClass} style={inputStyle} />
              </Field>

              <Field label="Confirm New Password" required>
                <input type={showPwd ? "text" : "password"} name="confirmPassword" value={pwd.confirmPassword} onChange={handlePwdChange} required minLength={6} autoComplete="new-password" placeholder="Type the new password again" className={inputClass} style={inputStyle} />
              </Field>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="submit" disabled={changing} className="flex items-center gap-2 rounded-lg font-bold uppercase transition-all duration-300 hover:bg-[#010D14] hover:text-white disabled:opacity-60" style={{ backgroundColor: GOLD, color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "13px 30px" }}>
                <Lock style={{ width: "1rem", height: "1rem" }} />
                {changing ? "Changing…" : "Change Password"}
              </button>

              <button type="button" onClick={() => setShowPwd((v) => !v)} className="flex items-center gap-2 rounded-lg font-bold transition-colors hover:bg-[#E8EAEE]" style={{ backgroundColor: "#FFFFFF", color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "13px 24px" }}>
                {showPwd ? <EyeOff style={{ width: "1rem", height: "1rem" }} /> : <Eye style={{ width: "1rem", height: "1rem" }} />}
                {showPwd ? "Hide what I typed" : "Show what I typed"}
              </button>
            </div>
          </form>
        </Panel>
      </div>

      {publicPreview && (
        <div className="mt-5">
          <Panel icon={Building2} title="What the Website Shows">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {[
                { label: "Company", value: publicPreview.companyName },
                { label: "Tagline", value: publicPreview.tagline || "—" },
                { label: "WhatsApp", value: publicPreview.whatsappNumber || "—" },
                { label: "Team in navbar", value: publicPreview.showTeamInNavbar ? "Shown" : "Hidden" },
                { label: publicPreview.constructionOffice?.label || "Construction Office", value: publicPreview.constructionOffice?.phone || "—" },
                { label: publicPreview.registeredOffice?.label || "Registered Office", value: publicPreview.registeredOffice?.phone || "—" },
              ].map((r) => (
                <div key={r.label} className="flex items-center justify-between gap-3 rounded-lg p-3" style={{ backgroundColor: "#EFF3FA" }}>
                  <span style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "12px" }}>{r.label}</span>
                  <span className="truncate font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "13px" }}>{r.value}</span>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      )}
    </AdminLayout>
  );
}
