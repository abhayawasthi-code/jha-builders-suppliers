import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHero from "../components/PageHero";
import Button from "../components/Button";
import ProjectCard from "../components/ProjectCard";

// Only categories that actually have projects — an empty filter is a dead end.
const filters = [
  "ALL",
  "BADMINTON COURT",
  "BIO-MINING",
  "BOREWELLS",
  "ROOFING WORK",
  "MARKET",
  "SCHOOL",
  "GARDEN",
  "BRIDGE",
  "HOSPITAL",
  "DIVIDER",
];

const P = "https://www.jhapcompany.com/assets/images/project/style2";

// Copy is written once per category, so every card in a category stays in step.
const COPY = {
  badminton:
    "We had successfully Constructed Badminton Court in Nanipark Play Ground at Adarshpark, Bhiwandi",
  bioMining:
    "We had successfully completed as the Land Reclamation process through Biomining, Resource Recovery and Scientific Rejets Disposal, at Vadavali Dumping Ground, Badlapur",
  boreWell:
    "We are Expertise in Completing the works of Barewells, and Handpumps-Repairing and Reconstructing.",
  roofing:
    "We had Successfully completed Erected Weather shed & Constructed Record Room over Terrace of Mahapalika Bhavan in KDMC Head Quarters.",
  market: "We had Successfully completed Vegetable Market",
  school: "School Completed project in UMC",
  garden: "Beautification and Development of Garden",
  bridge:
    "Construction of Minor Bridge is our completed project at Sanjay Gandhi nagar near Ulhasnagar Station.",
  hospital: "Structural Strengthening of Chhatrapati Shivaji Maharaj Hospital",
  divider: "Construction of Minor Divider is our completed project",
};

// Every real project photo, once each — the list used to repeat itself three
// times over, so the same project appeared again and again down the page.
const allProjects = [
  { title: "Badminton Court", category: "BADMINTON COURT", img: `${P}/badminton-court-1.jpg`, desc: COPY.badminton },
  { title: "Badminton Court", category: "BADMINTON COURT", img: `${P}/badminton-court-2.jpg`, desc: COPY.badminton },
  { title: "Badminton Court", category: "BADMINTON COURT", img: `${P}/badminton-court-3.jpg`, desc: COPY.badminton },

  { title: "Bio Mining", category: "BIO-MINING", img: `${P}/bio-mining-1.jpg`, desc: COPY.bioMining },
  { title: "Bio Mining", category: "BIO-MINING", img: `${P}/bio-mining-2.jpg`, desc: COPY.bioMining },
  { title: "Bio Mining", category: "BIO-MINING", img: `${P}/bio-mining-3.jpg`, desc: COPY.bioMining },

  { title: "Bore Well", category: "BOREWELLS", img: `${P}/bore-well-1.jpg`, desc: COPY.boreWell },
  { title: "Bore Well", category: "BOREWELLS", img: `${P}/bore-well-2.jpg`, desc: COPY.boreWell },

  { title: "Roofing Work", category: "ROOFING WORK", img: `${P}/roffing-1.jpg`, desc: COPY.roofing },
  { title: "Roofing Work", category: "ROOFING WORK", img: `${P}/roffing-2.jpg`, desc: COPY.roofing },
  { title: "Roofing Work", category: "ROOFING WORK", img: `${P}/roffing-3.jpg`, desc: COPY.roofing },

  { title: "Vegetable Market", category: "MARKET", img: `${P}/market-1.jpg`, desc: COPY.market },
  { title: "Vegetable Market", category: "MARKET", img: `${P}/market-2.jpg`, desc: COPY.market },

  { title: "School Building", category: "SCHOOL", img: `${P}/school-1.jpg`, desc: COPY.school },
  { title: "School Building", category: "SCHOOL", img: `${P}/school-2.jpg`, desc: COPY.school },
  { title: "School Building", category: "SCHOOL", img: `${P}/school-3.jpg`, desc: COPY.school },
  { title: "School Building", category: "SCHOOL", img: `${P}/school-4.jpg`, desc: COPY.school },

  { title: "Garden", category: "GARDEN", img: `${P}/garden-1.jpg`, desc: COPY.garden },
  { title: "Garden", category: "GARDEN", img: `${P}/garden-2.jpg`, desc: COPY.garden },

  { title: "Minor Bridge", category: "BRIDGE", img: `${P}/bridge-1.jpg`, desc: COPY.bridge },
  { title: "Minor Bridge", category: "BRIDGE", img: `${P}/bridge-2.jpg`, desc: COPY.bridge },
  { title: "Minor Bridge", category: "BRIDGE", img: `${P}/bridge-3.jpg`, desc: COPY.bridge },
  { title: "Minor Bridge", category: "BRIDGE", img: `${P}/bridge-4.jpg`, desc: COPY.bridge },

  { title: "Hospital", category: "HOSPITAL", img: `${P}/hospital-1.jpg`, desc: COPY.hospital },
  { title: "Hospital", category: "HOSPITAL", img: `${P}/hospital-2.jpg`, desc: COPY.hospital },

  { title: "Minor Divider", category: "DIVIDER", img: `${P}/divider-1.jpg`, desc: COPY.divider },
  { title: "Minor Divider", category: "DIVIDER", img: `${P}/divider-2.jpg`, desc: COPY.divider },
  { title: "Minor Divider", category: "DIVIDER", img: `${P}/divider-3.jpg`, desc: COPY.divider },
  { title: "Minor Divider", category: "DIVIDER", img: `${P}/divider-4.jpg`, desc: COPY.divider },
  { title: "Minor Divider", category: "DIVIDER", img: `${P}/divider-5.jpg`, desc: COPY.divider },
  { title: "Minor Divider", category: "DIVIDER", img: `${P}/divider-6.jpg`, desc: COPY.divider },
];

export default function CompletedProjectsPage() {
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
        eyebrow="Our work"
        title="Completed"
        accent="Projects"
        crumb="Completed Projects"
        subtitle="Roads, bridges, stadiums and public infrastructure delivered on time and to specification."
      />

      {/* Completed Projects Grid */}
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
              Completed Projects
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
