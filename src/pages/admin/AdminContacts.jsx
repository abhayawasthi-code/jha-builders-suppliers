import { useEffect, useState } from "react";
import { Trash2, Check, RotateCcw } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

const NAVY = "#010D14";
const GOLD = "#FFB703";

const SOURCES = ["Office Side", "Plant Side"];

const formatDate = (value) =>
  new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

export default function AdminContacts() {
  const [contacts, setContacts] = useState([]);
  const [source, setSource] = useState("Office Side");
  const [filter, setFilter] = useState("ALL");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const { data } = await api.get("/contact");
      setContacts(data.contacts);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load enquiries");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const toggleRead = async (id) => {
    try {
      const { data } = await api.patch(`/contact/${id}/read`);
      setContacts((list) => list.map((c) => (c._id === id ? data.contact : c)));
    } catch (err) {
      setError(err.response?.data?.message || "Could not update enquiry");
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this enquiry permanently?")) return;
    try {
      await api.delete(`/contact/${id}`);
      setContacts((list) => list.filter((c) => c._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete enquiry");
    }
  };

  // Enquiries saved before the source field existed default to Office Side
  const inSource = contacts.filter((c) =>
    source === "Office Side" ? c.source !== "Plant Side" : c.source === "Plant Side"
  );

  const visible = inSource.filter((c) =>
    filter === "ALL" ? true : filter === "UNREAD" ? !c.isRead : c.isRead
  );

  const countFor = (s) =>
    contacts.filter((c) => (s === "Office Side" ? c.source !== "Plant Side" : c.source === "Plant Side")).length;

  return (
    <AdminLayout title="Enquiries">
      {/* Source tabs — which contact form the enquiry came from */}
      <div className="mb-6 flex flex-wrap gap-2 border-b border-black/10">
        {SOURCES.map((s) => {
          const active = source === s;
          const unread = contacts.filter(
            (c) => !c.isRead && (s === "Office Side" ? c.source !== "Plant Side" : c.source === "Plant Side")
          ).length;

          return (
            <button
              key={s}
              type="button"
              onClick={() => setSource(s)}
              className="relative -mb-px flex items-center gap-2 transition-colors duration-200"
              style={{
                color: active ? NAVY : "#8A94A6",
                fontFamily: "Roboto",
                fontSize: "15px",
                fontWeight: active ? 700 : 500,
                padding: "12px 22px",
                borderBottom: `3px solid ${active ? GOLD : "transparent"}`,
              }}
            >
              {s}
              <span className="rounded-full px-2 py-[2px] font-bold" style={{ backgroundColor: active ? GOLD : "#E8EAEE", color: NAVY, fontSize: "11px" }}>
                {countFor(s)}
              </span>
              {unread > 0 && (
                <span className="h-[7px] w-[7px] rounded-full" style={{ backgroundColor: "#C0392B" }} title={`${unread} unread`} />
              )}
            </button>
          );
        })}
      </div>

      {/* Read state filter */}
      <div className="mb-6 flex flex-wrap gap-3">
        {["ALL", "UNREAD", "READ"].map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className="rounded-lg transition-colors duration-200"
            style={{
              backgroundColor: filter === f ? GOLD : "#FFFFFF",
              color: NAVY,
              fontFamily: "Roboto",
              fontSize: "14px",
              fontWeight: 500,
              padding: "10px 22px",
            }}
          >
            {f}
            {f === "UNREAD" && <span className="ml-2 font-bold">{inSource.filter((c) => !c.isRead).length}</span>}
          </button>
        ))}
      </div>

      {loading && <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>}

      {error && <div className="mb-6 rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>}

      {!loading && visible.length === 0 && (
        <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5">
          <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>
            No {filter === "ALL" ? "" : filter.toLowerCase() + " "}enquiries from the <strong>{source}</strong> form yet.
          </p>
        </div>
      )}

      <div className="flex flex-col gap-5">
        {visible.map((c) => (
          <div
            key={c._id}
            className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5"
            style={{ borderLeft: `4px solid ${c.isRead ? "#E8EAEE" : GOLD}` }}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <h3 className="font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "18px" }}>
                  {c.name}
                  {!c.isRead && (
                    <span className="ml-2 rounded-full px-2 py-[3px] align-middle font-bold" style={{ backgroundColor: GOLD, color: NAVY, fontSize: "10px" }}>
                      NEW
                    </span>
                  )}
                </h3>

                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                  <a href={`mailto:${c.email}`} className="transition-colors hover:text-[#FFB703]" style={{ color: "#333333", fontFamily: "Roboto", fontSize: "14px" }}>
                    ✉ {c.email}
                  </a>
                  {c.phone && (
                    <a href={`tel:${c.phone}`} className="transition-colors hover:text-[#FFB703]" style={{ color: "#333333", fontFamily: "Roboto", fontSize: "14px" }}>
                      ✆ {c.phone}
                    </a>
                  )}
                </div>
              </div>

              <div className="flex flex-shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleRead(c._id)}
                  title={c.isRead ? "Mark as unread" : "Mark as read"}
                  className="grid h-[38px] w-[38px] place-items-center rounded-lg transition-colors hover:bg-[#010D14] hover:text-white"
                  style={{ backgroundColor: "#EFF3FA", color: NAVY }}
                >
                  {c.isRead ? <RotateCcw style={{ width: "1rem", height: "1rem" }} /> : <Check style={{ width: "1rem", height: "1rem" }} />}
                </button>

                <button
                  type="button"
                  onClick={() => remove(c._id)}
                  title="Delete enquiry"
                  className="grid h-[38px] w-[38px] place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-600 hover:text-white"
                  style={{ backgroundColor: "#FDECEC" }}
                >
                  <Trash2 style={{ width: "1rem", height: "1rem" }} />
                </button>
              </div>
            </div>

            {c.subject && (
              <p className="mt-4 font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "15px" }}>
                {c.subject}
              </p>
            )}

            <p
              className="mt-2 rounded-lg p-4"
              style={{ backgroundColor: "#EFF3FA", color: "#333333", fontFamily: "Roboto", fontSize: "15px", lineHeight: "26px" }}
            >
              {c.note}
            </p>

            <p className="mt-3" style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "13px" }}>
              {formatDate(c.createdAt)}
            </p>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
