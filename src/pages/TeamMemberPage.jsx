import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  BadgeCheck,
  Briefcase,
  GraduationCap,
  Target,
  CalendarDays,
  Building2,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHero from "../components/PageHero";
import Button from "../components/Button";
import api from "../api";

// A single fact from the admin form. Renders nothing when the field was left
// blank, so a sparse profile does not show a grid of empty boxes.
const Fact = ({ icon: Icon, label, value }) =>
  value ? (
    <div
      className="rounded-lg bg-white"
      style={{ padding: "18px 20px", boxShadow: "0 1px 3px rgba(16,24,40,0.07)" }}
    >
      <div className="flex items-center gap-2">
        <Icon style={{ width: "15px", height: "15px", color: "#FFB703" }} strokeWidth={2.5} />
        <span
          className="font-bold uppercase"
          style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "11.5px", letterSpacing: "1.2px" }}
        >
          {label}
        </span>
      </div>
      <p
        className="font-semibold"
        style={{ color: "#010D14", fontFamily: "Roboto", fontSize: "16px", lineHeight: "24px", paddingTop: "8px" }}
      >
        {value}
      </p>
    </div>
  ) : null;

const Panel = ({ title, children }) => (
  <div
    className="rounded-xl bg-white"
    style={{ padding: "28px 26px 30px", boxShadow: "0 1px 3px rgba(16,24,40,0.07)" }}
  >
    <h3
      className="font-bold"
      style={{ color: "#010D14", fontFamily: '"Playfair Display", serif', fontSize: "23px" }}
    >
      {title}
    </h3>
    <span className="mt-3 mb-6 block" style={{ width: "44px", height: "3px", backgroundColor: "#FFB703" }} />
    {children}
  </div>
);

const ContactLine = ({ icon: Icon, children }) => (
  <li className="flex items-start gap-3">
    <Icon
      className="mt-[3px] shrink-0"
      style={{ width: "17px", height: "17px", color: "#FFB703" }}
      strokeWidth={2.4}
    />
    <span style={{ fontFamily: "Roboto", fontSize: "15px", lineHeight: "24px" }}>{children}</span>
  </li>
);

export default function TeamMemberPage() {
  const { id } = useParams();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    window.scrollTo({ top: 0 });

    // /team/:id is admin-only, so the public page picks its member
    // out of the public list instead.
    api
      .get("/team")
      .then(({ data }) => {
        if (cancelled) return;
        const found = data.members.find((m) => m._id === id);
        if (found) setMember(found);
        else setError("This team member could not be found.");
      })
      .catch(() => {
        if (!cancelled) setError("Could not load this profile right now.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  const joined = member?.joiningDate
    ? new Date(member.joiningDate).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  const hasContact = member && (member.email || member.phone || member.officeLocation);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <PageHero
        eyebrow={member ? member.designation : "Profile"}
        title={member ? member.name : "Team Member"}
        crumb={member ? member.name : "Profile"}
        parentTo="/team"
        parentLabel="Team"
        wedgeColor="#F6F7F9"
      />

      <section className="w-full" style={{ backgroundColor: "#F6F7F9" }}>
        <div className="mx-auto max-w-7xl px-6 py-[70px] sm:px-8 lg:px-10 lg:py-[100px]">
          {loading && (
            <p className="text-center" style={{ color: "#5A6472", fontFamily: "Roboto" }}>
              Loading…
            </p>
          )}

          {error && (
            <div className="text-center">
              <p className="text-red-600" style={{ fontFamily: "Roboto" }}>
                {error}
              </p>
              <Link
                to="/team"
                className="mt-4 inline-block font-bold transition-colors hover:text-[#16224A]"
                style={{ color: "#FFB703", fontFamily: "Roboto" }}
              >
                &larr; Back to Team
              </Link>
            </div>
          )}

          {member && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[370px_1fr] lg:gap-10">
              {/* Left — photo and contact, held in place while the details scroll */}
              <div className="flex flex-col gap-7 lg:sticky lg:top-[140px] lg:self-start">
                <div className="group relative">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-4 -left-4 h-[58%] w-[52%] rounded-bl-lg"
                    style={{ border: "4px solid #FFB703", borderTop: "none", borderRight: "none" }}
                  />
                  <div className="relative overflow-hidden rounded-xl shadow-xl ring-1 ring-black/5">
                    {member.photo ? (
                      <img
                        src={member.photo}
                        alt={member.name}
                        className="aspect-[4/5] w-full object-cover"
                      />
                    ) : (
                      <span
                        className="grid aspect-[4/5] w-full place-items-center font-bold"
                        style={{
                          backgroundColor: "#E7ECF5",
                          color: "#AFBACE",
                          fontSize: "86px",
                          fontFamily: '"Playfair Display", serif',
                        }}
                      >
                        {member.name.charAt(0)}
                      </span>
                    )}
                  </div>
                </div>

                {hasContact && (
                  <div
                    className="rounded-xl text-white"
                    style={{ backgroundColor: "#0F1836", padding: "28px 26px 30px" }}
                  >
                    <h3
                      className="font-bold"
                      style={{ fontFamily: '"Playfair Display", serif', fontSize: "21px" }}
                    >
                      Contact
                    </h3>
                    <span
                      className="mt-3 mb-6 block"
                      style={{ width: "40px", height: "3px", backgroundColor: "#FFB703" }}
                    />

                    <ul className="flex flex-col gap-4">
                      {member.email && (
                        <ContactLine icon={Mail}>
                          <a
                            href={`mailto:${member.email}`}
                            className="break-all transition-colors hover:text-[#FFB703]"
                          >
                            {member.email}
                          </a>
                        </ContactLine>
                      )}
                      {member.phone && (
                        <ContactLine icon={Phone}>
                          <a
                            href={`tel:${member.phone.replace(/\s/g, "")}`}
                            className="transition-colors hover:text-[#FFB703]"
                          >
                            {member.phone}
                          </a>
                        </ContactLine>
                      )}
                      {member.officeLocation && (
                        <ContactLine icon={MapPin}>{member.officeLocation}</ContactLine>
                      )}
                    </ul>

                    {member.socialLink && (
                      <Button
                        as="a"
                        href={member.socialLink}
                        size="sm"
                        fullWidth
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-7"
                      >
                        View Profile
                      </Button>
                    )}
                  </div>
                )}
              </div>

              {/* Right — everything the admin filled in */}
              <div className="flex flex-col gap-7">
                <div
                  className="rounded-xl bg-white"
                  style={{ padding: "30px 28px 32px", boxShadow: "0 1px 3px rgba(16,24,40,0.07)" }}
                >
                  <p
                    className="font-bold uppercase"
                    style={{ color: "#FFB703", fontFamily: "Roboto", fontSize: "13px", letterSpacing: "1.5px" }}
                  >
                    {member.designation}
                    {member.department ? ` · ${member.department}` : ""}
                  </p>

                  <h2
                    className="font-bold"
                    style={{
                      color: "#010D14",
                      fontFamily: '"Playfair Display", serif',
                      fontSize: "clamp(28px, 4.4vw, 40px)",
                      lineHeight: "1.2",
                      margin: "12px 0px 0px 0px",
                    }}
                  >
                    {member.name}
                  </h2>

                  {member.bio && (
                    <blockquote
                      className="italic"
                      style={{
                        borderLeft: "4px solid #FFB703",
                        padding: "4px 0px 4px 22px",
                        margin: "24px 0px 0px 0px",
                        color: "#41485A",
                        fontFamily: "Roboto",
                        fontSize: "16.5px",
                        lineHeight: "30px",
                      }}
                    >
                      {member.bio}
                    </blockquote>
                  )}
                </div>

                {/* Facts grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Fact icon={Briefcase} label="Experience" value={member.experience} />
                  <Fact icon={GraduationCap} label="Qualification" value={member.qualification} />
                  <Fact icon={Target} label="Specialization" value={member.specialization} />
                  <Fact icon={Building2} label="Department" value={member.department} />
                  <Fact icon={BadgeCheck} label="Employee ID" value={member.employeeId} />
                  <Fact icon={CalendarDays} label="Joining Date" value={joined} />
                </div>

                {member.responsibilities?.length > 0 && (
                  <Panel title="Key Responsibilities">
                    <ul className="grid gap-4 sm:grid-cols-2">
                      {member.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span
                            className="mt-[9px] inline-block shrink-0 rounded-full"
                            style={{ width: "7px", height: "7px", backgroundColor: "#FFB703" }}
                          />
                          <span
                            style={{
                              color: "#41485A",
                              fontFamily: "Roboto",
                              fontSize: "15.5px",
                              lineHeight: "26px",
                            }}
                          >
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </Panel>
                )}

                {member.skills?.length > 0 && (
                  <Panel title="Core Skills">
                    <div className="flex flex-wrap gap-3">
                      {member.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full font-medium transition-colors duration-300 hover:bg-[#16224A] hover:text-white"
                          style={{
                            backgroundColor: "#EEF2FA",
                            color: "#16224A",
                            fontFamily: "Roboto",
                            fontSize: "14.5px",
                            padding: "11px 22px",
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </Panel>
                )}

                <Link
                  to="/team"
                  className="inline-block font-bold transition-colors hover:text-[#FFB703]"
                  style={{ color: "#16224A", fontFamily: "Roboto", fontSize: "15px" }}
                >
                  &larr; Back to Team
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
