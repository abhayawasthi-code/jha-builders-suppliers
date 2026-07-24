import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../api";
import PageHero from "../components/PageHero";

export default function TeamPage() {
  const [members, setMembers] = useState([]);
  const [designation, setDesignation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ?role=hr-manager comes from the navbar dropdown
  const [searchParams] = useSearchParams();
  const role = searchParams.get("role");

  useEffect(() => {
    // Guard against a slow first request landing after a newer one
    let cancelled = false;
    window.scrollTo({ top: 0 });

    api
      .get("/team", { params: role ? { slug: role } : {} })
      .then(({ data }) => {
        if (cancelled) return;
        setMembers(data.members);
        setDesignation(data.designation || null);
        setError("");
      })
      .catch(() => {
        if (!cancelled) setError("Could not load the team right now.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [role]);

  // Group by designation, keeping the order the admin set
  const groups = [];
  members.forEach((m) => {
    const found = groups.find((g) => g.designation === m.designation);
    if (found) found.members.push(m);
    else groups.push({ designation: m.designation, members: [m] });
  });

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <PageHero
        eyebrow="Our people"
        title={designation ? "Our" : "Our"}
        accent={designation || "Team"}
        crumb={designation || "Our Team"}
        subtitle={
          designation
            ? `Meet the ${designation.toLowerCase()} team behind our projects.`
            : "The engineers and managers who plan, build and deliver every project."
        }
      />

      {/* Team */}
      <section className="w-full bg-white" style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>
        <div className="mx-auto max-w-7xl px-6 py-[80px] sm:px-8 lg:px-4 lg:py-[120px]">
          {loading && <p className="text-center">Loading team…</p>}
          {error && <p className="text-center text-red-600">{error}</p>}

          {!loading && !error && members.length === 0 && (
            <div className="text-center">
              <p style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "16px" }}>
                {role
                  ? "No one has been added under this role yet."
                  : "No team members have been added yet."}
              </p>
              {role && (
                <Link
                  to="/team"
                  className="mt-4 inline-block font-bold transition-colors hover:text-[#16224A]"
                  style={{ color: "#FFB703", fontFamily: "Roboto", fontSize: "15px" }}
                >
                  &larr; View the whole team
                </Link>
              )}
            </div>
          )}

          {/* Back link when a single role is being shown */}
          {!loading && !error && role && members.length > 0 && (
            <Link
              to="/team"
              className="mb-10 inline-block font-bold transition-colors hover:text-[#16224A]"
              style={{ color: "#FFB703", fontFamily: "Roboto", fontSize: "15px" }}
            >
              &larr; View the whole team
            </Link>
          )}

          {groups.map((group) => (
            <div key={group.designation} className="mb-[70px] last:mb-0">
              <h2
                className="mb-8 font-bold"
                style={{
                  color: "#010D14",
                  fontFamily: '"Playfair Display", serif',
                  fontSize: "clamp(25px, 4vw, 32px)",
                }}
              >
                {group.designation}
                <span className="mt-3 block" style={{ width: "65px", height: "4px", backgroundColor: "#FFB703" }} />
              </h2>

              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {group.members.map((m) => (
                  <Link
                    key={m._id}
                    to={`/team/${m._id}`}
                    className="group block overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/5 transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16224A] motion-reduce:transform-none"
                  >
                    <div className="relative overflow-hidden" style={{ height: "290px", backgroundColor: "#EFF3FA" }}>
                      {m.photo ? (
                        <img
                          src={m.photo}
                          alt={m.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08] motion-reduce:transform-none"
                        />
                      ) : (
                        <span
                          className="grid h-full w-full place-items-center font-bold"
                          style={{ color: "#C9CFD8", fontSize: "48px", fontFamily: '"Playfair Display", serif' }}
                        >
                          {m.name.charAt(0)}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col" style={{ padding: "20px 20px 22px" }}>
                      <span
                        className="mb-3 block transition-all duration-500 ease-out group-hover:w-[46px]"
                        style={{ width: "24px", height: "3px", backgroundColor: "#FFB703" }}
                      />
                      <h3
                        className="font-bold transition-colors duration-300 group-hover:text-[#16224A]"
                        style={{ color: "#010D14", fontFamily: '"Playfair Display", serif', fontSize: "20px" }}
                      >
                        {m.name}
                      </h3>
                      <p className="pt-1" style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "14px" }}>
                        {m.designation}
                        {m.department ? ` · ${m.department}` : ""}
                      </p>

                      {/* A little of what the admin filled in, so the card is
                          worth reading before anyone clicks through. */}
                      {(m.experience || m.qualification) && (
                        <dl className="mt-4 flex flex-col gap-2">
                          {m.experience && (
                            <div className="flex gap-2">
                              <dt
                                className="shrink-0 font-bold uppercase"
                                style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "11px", letterSpacing: "0.8px", width: "62px" }}
                              >
                                Exp.
                              </dt>
                              <dd style={{ color: "#41485A", fontFamily: "Roboto", fontSize: "13.5px" }}>
                                {m.experience}
                              </dd>
                            </div>
                          )}
                          {m.qualification && (
                            <div className="flex gap-2">
                              <dt
                                className="shrink-0 font-bold uppercase"
                                style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "11px", letterSpacing: "0.8px", width: "62px" }}
                              >
                                Qual.
                              </dt>
                              <dd style={{ color: "#41485A", fontFamily: "Roboto", fontSize: "13.5px", lineHeight: "20px" }}>
                                {m.qualification}
                              </dd>
                            </div>
                          )}
                        </dl>
                      )}

                      {m.skills?.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {m.skills.slice(0, 3).map((s) => (
                            <span
                              key={s}
                              className="rounded-full"
                              style={{
                                backgroundColor: "#EEF2FA",
                                color: "#16224A",
                                fontFamily: "Roboto",
                                fontSize: "11.5px",
                                padding: "5px 11px",
                              }}
                            >
                              {s}
                            </span>
                          ))}
                          {m.skills.length > 3 && (
                            <span
                              style={{ color: "#8A94A6", fontFamily: "Roboto", fontSize: "11.5px", padding: "5px 2px" }}
                            >
                              +{m.skills.length - 3}
                            </span>
                          )}
                        </div>
                      )}

                      <span
                        className="mt-5 inline-flex items-center gap-1 font-bold uppercase transition-colors duration-300 group-hover:text-[#16224A]"
                        style={{ color: "#FFB703", fontFamily: "Roboto", fontSize: "12px", letterSpacing: "1px" }}
                      >
                        View full profile &rarr;
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
