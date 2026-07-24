import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Upload, Link2, X, Check } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

const NAVY = "#010D14";
const GOLD = "#FFB703";

const emptyForm = {
  title: "",
  image: "",
  icon: "",
  description: "",
  displayOrder: 0,
  status: "Active",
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
        {hint && <span className="ml-2 font-normal normal-case" style={{ color: "#8A94A6", letterSpacing: 0 }}>{hint}</span>}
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

// Paste-URL / upload switch, reused for the image and the icon
function ModeTabs({ mode, setMode }) {
  return (
    <div className="mb-3 inline-flex rounded-lg p-1" style={{ backgroundColor: "#EFF3FA" }}>
      {[
        { key: "url", label: "Paste URL", icon: Link2 },
        { key: "upload", label: "Upload File", icon: Upload },
      ].map(({ key, label, icon: Icon }) => (
        <button
          key={key}
          type="button"
          onClick={() => setMode(key)}
          className="flex items-center gap-2 rounded-md transition-colors duration-200"
          style={{
            backgroundColor: mode === key ? GOLD : "transparent",
            color: NAVY,
            fontFamily: "Roboto",
            fontSize: "13px",
            fontWeight: mode === key ? 700 : 500,
            padding: "8px 16px",
          }}
        >
          <Icon style={{ width: "0.9rem", height: "0.9rem" }} />
          {label}
        </button>
      ))}
    </div>
  );
}

export default function AdminServiceForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [icons, setIcons] = useState([]);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(isEdit);
  const [imageMode, setImageMode] = useState("url");
  const [iconMode, setIconMode] = useState("url");
  const [uploading, setUploading] = useState("");
  const imageRef = useRef(null);
  const iconRef = useRef(null);

  useEffect(() => {
    api
      .get("/services/options")
      .then(({ data }) => setIcons(data.icons || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!isEdit) return;

    api
      .get("/services/all")
      .then(({ data }) => {
        const s = (data.services || []).find((x) => x._id === id);
        if (!s) {
          setError("Service not found");
          return;
        }
        setForm({ ...emptyForm, ...s });
      })
      .catch((err) => setError(err.response?.data?.message || "Could not load service"))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // field is "image" or "icon"
  const handleUpload = (field, ref) => async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    setUploading(field);

    const body = new FormData();
    body.append("image", file);

    try {
      const { data } = await api.post("/upload", body);
      setForm((f) => ({ ...f, [field]: data.url }));
    } catch (err) {
      setError(err.response?.data?.message || `Could not upload the ${field}`);
    } finally {
      setUploading("");
      if (ref.current) ref.current.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.image) {
      setError("Please add a service image — paste a URL or upload a file.");
      return;
    }

    setSaving(true);
    try {
      if (isEdit) await api.put(`/services/${id}`, form);
      else await api.post("/services", form);
      navigate("/admin/services");
    } catch (err) {
      setError(err.response?.data?.message || "Could not save the service");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout title={isEdit ? "Edit Service" : "Add Service"}>
      {loading ? (
        <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {error && <div className="rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>}

          <Card title="Service Image">
            <ModeTabs mode={imageMode} setMode={setImageMode} />

            {imageMode === "url" ? (
              <input name="image" value={form.image} onChange={handleChange} placeholder="https://…/service.jpg" className={inputClass} style={inputStyle} />
            ) : (
              <div>
                <input
                  ref={imageRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleUpload("image", imageRef)}
                  disabled={uploading === "image"}
                  className="w-full cursor-pointer rounded-lg border border-dashed border-black/20 px-4 py-3 file:mr-4 file:cursor-pointer file:rounded-md file:border-0 file:bg-[#010D14] file:px-4 file:py-2 file:text-white"
                  style={inputStyle}
                />
                <p className="mt-2" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>
                  {uploading === "image" ? "Uploading…" : "JPG, PNG, WEBP or GIF · max 5 MB"}
                </p>
              </div>
            )}

            {form.image && (
              <div className="mt-4 flex items-start gap-4">
                <img src={form.image} alt="Preview" className="h-[110px] w-[160px] rounded-lg object-cover ring-1 ring-black/10" />
                <div className="min-w-0">
                  <p className="break-all" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>{form.image}</p>
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, image: "" }))}
                    className="mt-2 flex items-center gap-1 rounded-md px-3 py-1 text-red-600 transition-colors hover:bg-red-600 hover:text-white"
                    style={{ backgroundColor: "#FDECEC", fontFamily: "Roboto", fontSize: "12px" }}
                  >
                    <X style={{ width: "0.8rem", height: "0.8rem" }} />
                    Remove
                  </button>
                </div>
              </div>
            )}
          </Card>

          <Card title="Service Icon">
            {icons.length > 0 && (
              <div className="mb-5">
                <label className="mb-2 block font-bold uppercase" style={labelStyle}>
                  Preset Icons
                  <span className="ml-2 font-normal normal-case" style={{ color: "#8A94A6", letterSpacing: 0 }}>click to pick</span>
                </label>

                <div className="flex flex-wrap gap-3">
                  {icons.map((url) => (
                    <button
                      key={url}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, icon: url }))}
                      className="relative grid h-[62px] w-[62px] place-items-center rounded-lg ring-1 transition-colors"
                      style={{
                        backgroundColor: "#EFF3FA",
                        padding: "10px",
                        boxShadow: form.icon === url ? `0 0 0 2px ${GOLD}` : "none",
                      }}
                    >
                      <img src={url} alt="" className="h-full w-full object-contain" />
                      {form.icon === url && (
                        <span className="absolute -right-1 -top-1 grid h-[18px] w-[18px] place-items-center rounded-full" style={{ backgroundColor: GOLD }}>
                          <Check style={{ width: "0.7rem", height: "0.7rem", color: NAVY }} />
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <ModeTabs mode={iconMode} setMode={setIconMode} />

            {iconMode === "url" ? (
              <input name="icon" value={form.icon} onChange={handleChange} placeholder="https://…/icon.png" className={inputClass} style={inputStyle} />
            ) : (
              <div>
                <input
                  ref={iconRef}
                  type="file"
                  accept="image/png,image/webp,image/jpeg,image/gif,image/svg+xml"
                  onChange={handleUpload("icon", iconRef)}
                  disabled={uploading === "icon"}
                  className="w-full cursor-pointer rounded-lg border border-dashed border-black/20 px-4 py-3 file:mr-4 file:cursor-pointer file:rounded-md file:border-0 file:bg-[#010D14] file:px-4 file:py-2 file:text-white"
                  style={inputStyle}
                />
                <p className="mt-2" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>
                  {uploading === "icon" ? "Uploading…" : "PNG with a transparent background works best · max 5 MB"}
                </p>
              </div>
            )}

            {form.icon && (
              <div className="mt-4 flex items-start gap-4">
                <span className="grid h-[70px] w-[70px] flex-shrink-0 place-items-center rounded-full ring-1 ring-black/10" style={{ backgroundColor: "#FFFFFF", padding: "12px" }}>
                  <img src={form.icon} alt="Icon preview" className="h-full w-full object-contain" />
                </span>

                <div className="min-w-0">
                  <p className="break-all" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "12px" }}>{form.icon}</p>
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, icon: "" }))}
                    className="mt-2 flex items-center gap-1 rounded-md px-3 py-1 text-red-600 transition-colors hover:bg-red-600 hover:text-white"
                    style={{ backgroundColor: "#FDECEC", fontFamily: "Roboto", fontSize: "12px" }}
                  >
                    <X style={{ width: "0.8rem", height: "0.8rem" }} />
                    Remove
                  </button>
                </div>
              </div>
            )}

            <p className="mt-4" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "13px" }}>
              Leave the icon blank to use the first preset icon.
            </p>
          </Card>

          <Card title="Service Details">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field label="Service Title">
                <input name="title" value={form.title} onChange={handleChange} required placeholder="Road Construction" className={inputClass} style={inputStyle} />
              </Field>

              <Field label="Display Order" hint="lower shows first">
                <input type="number" name="displayOrder" value={form.displayOrder} onChange={handleChange} className={inputClass} style={inputStyle} />
              </Field>

              <div className="md:col-span-2">
                <Field label="Description">
                  <textarea name="description" value={form.description} onChange={handleChange} rows={4} placeholder="A short summary shown on the services page…" className={inputClass} style={inputStyle} />
                </Field>
              </div>

              <Field label="Status">
                <select name="status" value={form.status} onChange={handleChange} className={inputClass} style={inputStyle}>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </Field>
            </div>

            <p className="mt-4" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "13px" }}>
              Inactive services are hidden from the website services pages.
            </p>
          </Card>

          <div className="flex flex-wrap gap-3">
            <button type="submit" disabled={saving || Boolean(uploading)} className="rounded-lg font-bold uppercase transition-all duration-300 hover:bg-[#010D14] hover:text-white disabled:cursor-not-allowed disabled:opacity-60" style={{ backgroundColor: GOLD, color: NAVY, fontFamily: "Roboto", fontSize: "15px", padding: "14px 40px" }}>
              {saving ? "Saving…" : isEdit ? "Update Service" : "Add Service"}
            </button>

            <button type="button" onClick={() => navigate("/admin/services")} className="rounded-lg font-bold uppercase transition-colors hover:bg-[#E8EAEE]" style={{ backgroundColor: "#FFFFFF", color: NAVY, fontFamily: "Roboto", fontSize: "15px", padding: "14px 40px" }}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </AdminLayout>
  );
}
