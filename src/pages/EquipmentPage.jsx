import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHero from "../components/PageHero";

// Our own photos, served from /public so the page does not depend on an
// outside host. Each title matches what the photo actually shows.
const D = "/images/equ";

const equipments = [
  { title: "JCB Excavator", img: `${D}/sr1.jpeg` },
  { title: "Hitachi Excavator", img: `${D}/sr4.jpeg` },
  { title: "Road Roller", img: `${D}/sr3.jpeg` },
  { title: "Tandem Roller", img: `${D}/sr5.jpeg` },
  { title: "Asphalt Paving", img: `${D}/sr2.jpeg` },
  { title: "Sensor Paver", img: `${D}/paver.jpg` },
  { title: "Tipper", img: `${D}/sr6.jpeg` },
  { title: "Transit Mixer", img: `${D}/truck.jpg` },
  { title: "Pickup", img: `${D}/pickup.jpg` },
];

const otherMachines = [
  { title: "Bar Bending Machine", img: `${D}/equm1.jpeg` },
  { title: "Grit Mixer", img: `${D}/equm2.jpeg` },
];

// One card shape for both grids. The cards are not links, so the hover stays a
// quiet lift — nothing that suggests something is clickable.
function MachineCard({ title, img }) {
  return (
    <article className="group overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/5 transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-xl motion-reduce:transform-none motion-reduce:transition-none">
      <div className="relative overflow-hidden">
        <img
          src={img}
          alt={title}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08] motion-reduce:transform-none"
        />

        {/* Wash that lifts the photo out of flat white on hover */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "linear-gradient(to top, rgba(11,20,32,0.42) 0%, rgba(11,20,32,0) 55%)",
          }}
        />
      </div>

      {/* Title plate — turns navy on hover */}
      <div
        className="relative text-center transition-colors duration-500"
        style={{ backgroundColor: "#E8EAEE", padding: "20px 24px 22px" }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ backgroundColor: "#16224A" }}
        />

        <span
          className="relative mx-auto mb-3 block transition-all duration-500 ease-out group-hover:w-[46px]"
          style={{ width: "24px", height: "3px", backgroundColor: "#FFB703" }}
        />

        <h3
          className="relative font-bold transition-colors duration-500 group-hover:text-white"
          style={{ color: "#010D14", fontFamily: "Roboto, sans-serif", fontSize: "19px" }}
        >
          {title}
        </h3>
      </div>
    </article>
  );
}

export default function EquipmentPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <PageHero
        eyebrow="Our fleet"
        title="Equipment"
        crumb="Equipment"
        image="https://www.jhapcompany.com/assets/images/breadcrumbs/inr-2.jpg"
        subtitle="We are specialised in providing machines like JCB, loaders, cranes and more."
      />

      {/* Equipment Cards */}
      <section
        className="w-full bg-white"
        style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}
      >
        <div className="mx-auto max-w-7xl px-6 py-[80px] sm:px-8 lg:px-4 lg:py-[120px]">
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {equipments.map((item) => (
              <MachineCard key={item.title} title={item.title} img={item.img} />
            ))}
          </div>
        </div>
      </section>

      {/* Other Machines */}
      <section
        className="w-full bg-white"
        style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}
      >
        <div className="mx-auto max-w-7xl px-6 pb-[80px] sm:px-8 lg:px-4 lg:pb-[120px]">
          {/* Heading */}
          <div className="text-center">
            <h2
              className="font-bold"
              style={{
                color: "#010D14",
                fontFamily: '"Playfair Display", serif',
                fontSize: "clamp(30px, 5vw, 42px)",
                padding: "0px 0px 25px 0px",
              }}
            >
              Other Machines
            </h2>
            {/* Yellow double-line */}
            <div className="mb-12 flex items-center justify-center gap-[8px]">
              <span className="block" style={{ width: "12px", height: "4px", backgroundColor: "#FFB703" }}></span>
              <span className="block" style={{ width: "65px", height: "4px", backgroundColor: "#FFB703" }}></span>
            </div>
          </div>

          {/* Machine Cards — capped at two columns so the pair stays centred */}
          <div className="mx-auto grid max-w-[820px] grid-cols-1 gap-7 sm:grid-cols-2">
            {otherMachines.map((item) => (
              <MachineCard key={item.title} title={item.title} img={item.img} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
