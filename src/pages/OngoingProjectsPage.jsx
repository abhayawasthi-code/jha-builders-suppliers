import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHero from "../components/PageHero";
import Button from "../components/Button";
import ProjectCard from "../components/ProjectCard";

const filters = [
  "ALL",
  "BITUMEN WORK",
  "SPORTS COMPLEX",
  "CONCRETE ROADS",
  "STADIUM",
];

// Our own site photos, served from /public.
const P = "/images/on";

// Copy is written once per category so every card in it stays in step.
const COPY = {
  bitumen: "Repairs of Potholes.",
  // The sports complex photos are the site-development stage of the same
  // Balasaheb Thakre project, so they carry the same description.
  stadium:
    "We are Constructing Hon' Balasaheb Thakre Memorial Mini Stadium Building with commercial Units including an Site development with all infrastructure Services for Indoor and Outdoor Sports at Ulhasnagar VTC Ground.",
  concreteRoad: "PQC Roads (Pavement Quality Concrete)",
};

// Build a run of cards from a numbered image set.
const series = ({ title, category, file, count, desc }) =>
  Array.from({ length: count }, (_, i) => ({
    title,
    category,
    desc,
    img: `${P}/${file}-${i + 1}.jpg`,
  }));

// Every photo once — the list used to repeat itself three times over, and the
// images did not match their labels (bore-well photos under "Bitumen Work").
const allProjects = [
  // 1-8
  ...series({ title: "Bitumen Road Work", category: "BITUMEN WORK", file: "bitumen-work", count: 8, desc: COPY.bitumen }),
  // 9-13 — site development for the stadium project
  ...series({ title: "Sports Complex", category: "SPORTS COMPLEX", file: "sports-complex", count: 5, desc: COPY.stadium }),
  // 14-28
  ...series({ title: "Mini Stadium", category: "STADIUM", file: "stadium", count: 15, desc: COPY.stadium }),
  // 29-43
  ...series({ title: "PQC Road", category: "CONCRETE ROADS", file: "concreate-road", count: 15, desc: COPY.concreteRoad }),
];

export default function OngoingProjectsPage() {
  const [active, setActive] = useState("ALL");
  const [openKey, setOpenKey] = useState(null);

  const visible =
    active === "ALL"
      ? allProjects
      : allProjects.filter((p) => p.category === active);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <PageHero
        eyebrow="In progress"
        title="Ongoing"
        accent="Projects"
        crumb="Ongoing Projects"
        subtitle="Work currently under execution across Maharashtra and West Bengal."
      />

      {/* Projects Grid */}
      <section
        className="w-full bg-white"
        style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}
      >
        <div className="mx-auto max-w-7xl px-6 pt-[30px] pb-[70px] sm:px-8 lg:px-4 lg:pt-[30px] lg:pb-[110px]">
          {/* Heading */}
          <div className="text-center">
            <span
              className="block font-bold uppercase"
              style={{ color: "#FFB703", fontFamily: "Roboto", fontSize: "15px", margin: "0px 0px 5px 0px" }}
            >
              Latest
            </span>
            <h2
              className="font-bold"
              style={{
                color: "#010D14",
                fontFamily: '"Playfair Display", serif',
                fontSize: "clamp(30px, 5vw, 42px)",
                padding: "0px 0px 25px 0px",
              }}
            >
              Ongoing Projects
            </h2>
            {/* Yellow double-line */}
            <div className="mb-9 flex items-center justify-center gap-[8px]">
              <span className="block" style={{ width: "12px", height: "4px", backgroundColor: "#FFB703" }}></span>
              <span className="block" style={{ width: "65px", height: "4px", backgroundColor: "#FFB703" }}></span>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="mb-[35px] flex flex-wrap justify-center gap-[10px]">
            {filters.map((f) => (
              <Button
                key={f}
                type="button"
                variant={active === f ? "primary" : "subtle"}
                onClick={() => setActive(f)}
                aria-pressed={active === f}
              >
                {f}
              </Button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((p, i) => (
              <ProjectCard
                key={i}
                project={p}
                open={openKey === i}
                onToggle={() => setOpenKey(openKey === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
