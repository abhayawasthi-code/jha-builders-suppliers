import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Pencil, Trash2, Star, Eye, EyeOff } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

const NAVY = "#010D14";
const GOLD = "#FFB703";

export default function AdminTeam() {
  const [members, setMembers] = useState([]);
  const [tab, setTab] = useState("ALL");
  const [designations, setDesignations] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  // Controls whether the Team menu appears on the website navbar
  const [showTeam, setShowTeam] = useState(true);
  const [toggling, setToggling] = useState(false);
  const [notice, setNotice] = useState("");

  const load = async () => {
    try {
      const { data } = await api.get("/team/all");
      setMembers(data.members);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load team members");
    } finally {
      setLoading(false);
    }
  };

  const loadOptions = async () => {
    try {
      const { data } = await api.get("/team/options");
      setDesignations((data.designations || []).map((d) => d.name));
    } catch {
      setDesignations([]);
    }
  };

  const loadSetting = async () => {
    try {
      const { data } = await api.get("/settings/admin");
      setShowTeam(data.settings.showTeamInNavbar !== false);
    } catch {
      // leave it on
    }
  };

  useEffect(() => {
    load();
    loadOptions();
    loadSetting();
  }, []);

  const toggleTeamMenu = async () => {
    const next = !showTeam;
    setToggling(true);
    setError("");
    setNotice("");
    setShowTeam(next);

    try {
      await api.put("/settings", { showTeamInNavbar: next });
      setNotice(next ? "Team menu is now showing on the website navbar" : "Team menu is now hidden from the website navbar");
    } catch (err) {
      setShowTeam(!next);
      setError(err.response?.data?.message || "Could not change the setting");
    } finally {
      setToggling(false);
    }
  };

  const remove = async (id, name) => {
    if (!window.confirm(`Delete ${name} from the team?`)) return;
    try {
      await api.delete(`/team/${id}`);
      setMembers((list) => list.filter((m) => m._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete member");
    }
  };

  const tabs = ["ALL", ...new Set(members.map((m) => m.designation))];
  const visible = tab === "ALL" ? members : members.filter((m) => m.designation === tab);

  return (
    <AdminLayout title="Team">
      {/* Website navbar toggle */}
      <div
        className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl p-5 shadow-sm ring-1 ring-black/5"
        style={{ backgroundColor: showTeam ? "#F0FDF4" : "#FFFFFF" }}
      >
        <div className="flex items-center gap-3">
          <span className="grid h-[40px] w-[40px] flex-shrink-0 place-items-center rounded-full" style={{ backgroundColor: showTeam ? "#C7F0DB" : "#E8EAEE" }}>
            {showTeam ? <Eye style={{ width: "1.05rem", height: "1.05rem", color: "#16A34A" }} /> : <EyeOff style={{ width: "1.05rem", height: "1.05rem", color: "#8A94A6" }} />}
          </span>

          <div>
            <p className="font-bold" style={{ color: NAVY, fontFamily: "Roboto", fontSize: "15px" }}>Team menu on the website navbar</p>
            <p style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "12px" }}>
              {showTeam ? "Visitors can see the Team dropdown in the navbar." : "The Team dropdown is hidden from visitors — pages still work by URL."}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={toggleTeamMenu}
          disabled={toggling}
          role="switch"
          aria-checked={showTeam}
          aria-label="Show Team menu on the website"
          className="relative h-[34px] w-[64px] flex-shrink-0 rounded-full transition-colors duration-300 disabled:opacity-60"
          style={{ backgroundColor: showTeam ? "#16A34A" : "#C9CFD8" }}
        >
          <span className="absolute top-[3px] grid h-[28px] w-[28px] place-items-center rounded-full bg-white shadow transition-all duration-300" style={{ left: showTeam ? "33px" : "3px" }}>
            <span className="font-bold" style={{ color: showTeam ? "#16A34A" : "#8A94A6", fontSize: "9px" }}>{showTeam ? "ON" : "OFF"}</span>
          </span>
        </button>
      </div>

      {notice && <div className="mb-5 rounded-xl bg-green-50 p-4 text-green-800 ring-1 ring-green-200">{notice}</div>}

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "15px" }}>Members added here appear on the website team pages.</p>

        <Link
          to="/admin/team/add"
          className="flex items-center gap-2 rounded-lg font-bold uppercase transition-all duration-300 hover:bg-[#010D14] hover:text-white"
          style={{ backgroundColor: GOLD, color: NAVY, fontFamily: "Roboto", fontSize: "14px", padding: "12px 24px" }}
        >
          <Plus style={{ width: "1rem", height: "1rem" }} />
          Add Team Member
        </Link>
      </div>

      {/* Designation tabs */}
      <div className="mb-6 flex flex-wrap gap-2 border-b border-black/10">
        {tabs.map((d) => {
          const active = tab === d;
          const count = d === "ALL" ? members.length : members.filter((m) => m.designation === d).length;

          return (
            <button
              key={d}
              type="button"
              onClick={() => setTab(d)}
              className="relative -mb-px flex items-center gap-2 transition-colors duration-200"
              style={{
                color: active ? NAVY : "#8A94A6",
                fontFamily: "Roboto",
                fontSize: "14px",
                fontWeight: active ? 700 : 500,
                padding: "12px 18px",
                borderBottom: `3px solid ${active ? GOLD : "transparent"}`,
              }}
            >
              {d}
              <span className="rounded-full px-2 py-[2px] font-bold" style={{ backgroundColor: active ? GOLD : "#E8EAEE", color: NAVY, fontSize: "11px" }}>{count}</span>
            </button>
          );
        })}
      </div>

      {loading && <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>Loading…</p>}
      {error && <div className="mb-6 rounded-xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">{error}</div>}

      {!loading && visible.length === 0 && (
        <div className="rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5">
          <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>
            No team members yet. Click <strong>Add Team Member</strong> to create one — it will show up on the website team page straight away.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((m) => (
          <div key={m._id} className="flex flex-col rounded-xl bg-white p-5 shadow-sm ring-1 ring-black/5" style={{ borderLeft: `4px solid ${m.status === "Active" ? GOLD : "#E8EAEE"}` }}>
            <div className="flex items-start gap-4">
              {m.photo ? (
                <img src={m.photo} alt={m.name} className="h-[64px] w-[64px] flex-shrink-0 rounded-lg object-cover ring-1 ring-black/10" />
              ) : (
                <div className="grid h-[64px] w-[64px] flex-shrink-0 place-items-center rounded-lg font-bold" style={{ backgroundColor: "#EFF3FA", color: NAVY, fontSize: "20px" }}>
                  {m.name.charAt(0)}
                </div>
              )}

              <div className="min-w-0 flex-1">
                <h3 className="flex items-center gap-2 font-bold" style={{ color: NAVY, fontFamily: "Roboto, sans-serif", fontSize: "17px" }}>
                  {m.name}
                  {m.featured && <Star style={{ width: "0.95rem", height: "0.95rem", color: GOLD, fill: GOLD }} title="Featured member" />}
                </h3>
                <p style={{ color: GOLD, fontFamily: "Roboto", fontSize: "13px", fontWeight: 700 }}>{m.designation}</p>
                {m.department && (
                  <p style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "13px" }}>
                    {m.department}{m.employeeId ? ` · ${m.employeeId}` : ""}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full px-3 py-[3px] font-bold" style={{ backgroundColor: m.status === "Active" ? "#C7F0DB" : "#FDECEC", color: NAVY, fontSize: "11px" }}>{m.status}</span>
              <span className="rounded-full px-3 py-[3px]" style={{ backgroundColor: "#EFF3FA", color: NAVY, fontSize: "11px" }}>Order: {m.displayOrder}</span>
            </div>

            <div className="mt-5 flex gap-2 border-t border-black/10 pt-4">
              <Link to={`/admin/team/${m._id}/edit`} className="flex flex-1 items-center justify-center gap-2 rounded-lg py-2 font-bold transition-colors hover:bg-[#010D14] hover:text-white" style={{ backgroundColor: "#EFF3FA", color: NAVY, fontFamily: "Roboto", fontSize: "13px" }}>
                <Pencil style={{ width: "0.9rem", height: "0.9rem" }} />
                Edit
              </Link>

              <button type="button" onClick={() => remove(m._id, m.name)} className="grid h-[36px] w-[42px] place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-600 hover:text-white" style={{ backgroundColor: "#FDECEC" }} title="Delete member">
                <Trash2 style={{ width: "0.9rem", height: "0.9rem" }} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
