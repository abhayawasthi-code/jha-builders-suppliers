import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function TeamMemberProfile({ title, profile }) {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Breadcrumb Banner */}
      <section
        className="relative w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://www.jhapcompany.com/assets/images/breadcrumbs/inr-3.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-[#0b1420]/55"></div>

        <div
          className="relative mx-auto max-w-7xl text-center"
          style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px", padding: "80px 10px" }}
        >
          {/* Yellow line */}
          <span
            className="mx-auto mb-8 block"
            style={{ width: "65px", height: "5px", backgroundColor: "#FFB703" }}
          ></span>

          {/* Title */}
          <h1
            className="font-bold"
            style={{
              color: "#FFFFFF",
              fontFamily: '"Playfair Display", serif',
              fontSize: "clamp(30px, 7vw, 48px)",
              margin: "0px 0px 18px 0px",
              padding: "20px 0px 0px 0px",
            }}
          >
            {title}
          </h1>

          {/* Breadcrumbs */}
          <ul
            className="mx-auto inline-flex items-center justify-center"
            style={{
              color: "#333333",
              fontFamily: "Roboto",
              fontSize: "16px",
              backgroundColor: "#FFFFFF1A",
              padding: "13px 30px",
            }}
          >
            <li>
              <Link
                to="/home"
                style={{ color: "#FFFFFF", fontFamily: "Roboto", fontSize: "14px", padding: "0px 30px 0px 0px" }}
              >
                Home
              </Link>
            </li>
            <li className="flex items-center">
              <span
                className="mr-[15px] inline-block rounded-full"
                style={{ width: "7px", height: "7px", backgroundColor: "#FFB703" }}
              ></span>
              <span style={{ color: "#FFFFFF", fontFamily: "Roboto", fontSize: "14px" }}>
                {title}
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Profile */}
      <section className="w-full bg-[#eef2fa]" style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-[80px] sm:px-8 lg:grid-cols-[380px_1fr] lg:px-4 lg:py-[120px]">
          {/* Left column */}
          <div className="flex flex-col gap-8">
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <img
                src={profile.photo}
                alt={profile.name}
                className="h-auto w-full rounded object-contain"
              />
            </div>

            <div className="rounded-lg bg-[#0b1420] p-8 text-white">
              <h2 className="font-bold" style={{ fontFamily: '"Playfair Display", serif', fontSize: "22px" }}>
                Contact Information
              </h2>
              <span className="mt-3 mb-6 block" style={{ width: "50px", height: "3px", backgroundColor: "#FFB703" }}></span>

              <ul className="flex flex-col gap-5">
                <li className="flex items-center gap-3">
                  <span style={{ color: "#FFB703" }}>✉</span>
                  <a href={`mailto:${profile.email}`} className="hover:text-[#ffb703]" style={{ fontSize: "15px" }}>
                    {profile.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <span style={{ color: "#FFB703" }}>✆</span>
                  <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="hover:text-[#ffb703]" style={{ fontSize: "15px" }}>
                    {profile.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <span style={{ color: "#FFB703" }}>◉</span>
                  <span style={{ fontSize: "15px" }}>{profile.location}</span>
                </li>
              </ul>

              <Link
                to="/contact"
                className="mt-8 block bg-[#FFB703] text-center font-bold text-[#010D14] transition-colors hover:bg-[#e0a203]"
                style={{ padding: "16px 0px", fontSize: "16px" }}
              >
                View Profile
              </Link>
            </div>
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-8">
            <div className="rounded-lg bg-white p-8 shadow-sm sm:p-10">
              <p className="font-bold uppercase" style={{ color: "#FFB703", fontSize: "15px", letterSpacing: "0.5px" }}>
                {profile.role} &middot; {profile.department}
              </p>

              <h2
                className="font-bold"
                style={{
                  color: "#010D14",
                  fontFamily: '"Playfair Display", serif',
                  fontSize: "clamp(28px, 5vw, 42px)",
                  margin: "14px 0px 24px 0px",
                }}
              >
                {profile.name}
              </h2>

              <blockquote
                className="italic"
                style={{ borderLeft: "4px solid #FFB703", padding: "4px 0px 4px 22px", fontSize: "17px", lineHeight: "1.8" }}
              >
                &ldquo;{profile.bio}&rdquo;
              </blockquote>

              <dl className="mt-8">
                {profile.details.map((item) => (
                  <div key={item.label} className="border-b border-gray-100 py-4 last:border-b-0">
                    <dt className="font-bold uppercase" style={{ color: "#FFB703", fontSize: "13px", letterSpacing: "0.5px" }}>
                      {item.label}
                    </dt>
                    <dd className="mt-1" style={{ fontSize: "16px" }}>{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-lg bg-white p-8 shadow-sm sm:p-10">
              <h3 className="font-bold" style={{ color: "#010D14", fontFamily: '"Playfair Display", serif', fontSize: "24px" }}>
                Key Responsibilities
              </h3>
              <span className="mt-3 mb-6 block" style={{ width: "50px", height: "3px", backgroundColor: "#FFB703" }}></span>

              <ul className="flex flex-col gap-4">
                {profile.responsibilities.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="inline-block shrink-0 rounded-full" style={{ width: "7px", height: "7px", backgroundColor: "#FFB703" }}></span>
                    <span style={{ fontSize: "16px" }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg bg-white p-8 shadow-sm sm:p-10">
              <h3 className="font-bold" style={{ color: "#010D14", fontFamily: '"Playfair Display", serif', fontSize: "24px" }}>
                Core Skills
              </h3>
              <span className="mt-3 mb-6 block" style={{ width: "50px", height: "3px", backgroundColor: "#FFB703" }}></span>

              <div className="flex flex-wrap gap-3">
                {profile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-[#eef2fa] font-medium"
                    style={{ padding: "12px 24px", fontSize: "15px", color: "#010D14" }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
