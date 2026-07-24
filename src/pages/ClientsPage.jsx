import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHero from "../components/PageHero";

const SHOP = "https://www.jhapcompany.com/assets/images/shop";

const clients = [
  { logo: `${SHOP}/dept-logo.png`, title: "Government of Maharashtra" },
  { logo: `${SHOP}/kbmc.png`, title: "KBMC" },
  { logo: `${SHOP}/kdmc.png`, title: "KDMC" },
  { logo: `${SHOP}/krcl.png`, title: "KRCL" },
  { logo: `${SHOP}/midc.png`, title: "MIDC" },
  { logo: `${SHOP}/mmrda-logo.png`, title: "MMRDA" },
  { logo: `${SHOP}/umc.png`, title: "UMC" },
  { logo: `${SHOP}/tmc.png`, title: "TMC" },
  { logo: `${SHOP}/murbad.png`, title: "Murbad" },
  { logo: `${SHOP}/nhm-maharashtra-Logo.png`, title: "NHM Maharashtra" },
  { logo: `${SHOP}/pmgsy.png`, title: "PMGSY" },
  { logo: `${SHOP}/pwd.png`, title: "PWD" },
  { logo: `${SHOP}/rwd-Bihar.png`, title: "RWD Bihar" },
];

export default function ClientsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <PageHero
        eyebrow="Who we serve"
        title="Our"
        accent="Clients"
        crumb="Clients"
        subtitle="Trusted by municipal corporations, government departments and private developers."
      />

      {/* Clients Grid */}
      <section
        className="w-full bg-white"
        style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}
      >
        <div className="mx-auto max-w-7xl px-6 py-[80px] sm:px-8 lg:px-4 lg:py-[120px]">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {clients.map((client) => (
              <div
                key={client.title}
                className="group flex flex-col overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/5 transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-xl hover:ring-[#FFB703]/50 motion-reduce:transform-none"
              >
                {/* Fixed-height stage keeps every emblem on the same baseline,
                    whatever its own proportions are. Shown in full colour —
                    these are detailed government crests, and desaturating them
                    turns the fine work to mud. */}
                <div
                  className="flex items-center justify-center"
                  style={{ height: "150px", padding: "22px 24px", backgroundColor: "#FFFFFF" }}
                >
                  <img
                    src={client.logo}
                    alt={client.title}
                    loading="lazy"
                    className="max-h-full max-w-[86%] object-contain transition-transform duration-500 ease-out group-hover:scale-[1.07] motion-reduce:transform-none"
                  />
                </div>

                <div
                  className="mt-auto text-center transition-colors duration-500 group-hover:bg-[#16224A]"
                  style={{ backgroundColor: "#F4F6FA", padding: "14px 14px 16px" }}
                >
                  <span
                    className="mx-auto mb-2 block transition-all duration-500 ease-out group-hover:w-[34px]"
                    style={{ width: "18px", height: "3px", backgroundColor: "#FFB703" }}
                  />
                  <span
                    className="block font-bold transition-colors duration-500 group-hover:text-white"
                    style={{
                      color: "#16224A",
                      fontFamily: "Roboto",
                      fontSize: "13px",
                      lineHeight: "1.4",
                      letterSpacing: "0.3px",
                    }}
                  >
                    {client.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
