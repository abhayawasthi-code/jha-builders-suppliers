import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHero from "../components/PageHero";
import Button from "../components/Button";

export default function PlantsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <PageHero
        eyebrow="Our plants"
        title="Plants"
        crumb="Plants"
        image="https://www.jhapcompany.com/assets/images/breadcrumbs/inr-6.jpg"
        subtitle="Delivering high-quality ready-mix concrete, asphalt and concrete batching for durable infrastructure."
      />

      {/* Ready-Mix Concrete Section */}
      <section
        className="w-full bg-white"
        style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}
      >
        <div className="mx-auto max-w-7xl px-6 py-[80px] sm:px-8 lg:px-4 lg:py-[120px]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Left image */}
            <div className="group relative w-full">
              {/* Gold bracket sitting behind the photo */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 -left-4 h-[62%] w-[55%] rounded-bl-lg transition-all duration-500 ease-out group-hover:-bottom-5 group-hover:-left-5"
                style={{ border: "4px solid #FFB703", borderTop: "none", borderRight: "none" }}
              />

              <div className="relative overflow-hidden rounded-lg shadow-xl ring-1 ring-black/5">
                <img
                  src="/images/plant/plants1.jpeg"
                  alt="Ready-mix concrete batching plant with transit mixers"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transform-none"
                />
              </div>
            </div>

            {/* Right content */}
            <div className="w-full px-3">
              {/* Yellow line */}
              <span
                className="mb-6 block"
                style={{ width: "65px", height: "5px", backgroundColor: "#FFB703" }}
              ></span>

              <h2
                className="font-bold"
                style={{
                  color: "#010D14",
                  fontFamily: '"Playfair Display", serif',
                  fontSize: "clamp(26px, 4vw, 33px)",
                  padding: "0px 0px 30px 0px",
                }}
              >
                Ready-Mix Concrete
              </h2>

              <p
                style={{
                  color: "#333333",
                  fontFamily: "Roboto",
                  fontSize: "16px",
                  lineHeight: "28px",
                  margin: "0px 0px 25px 0px",
                }}
              >
                Ready-Mix Concrete (RMC) is manufactured in a controlled environment and
                delivered to the construction site in a ready-to-use form. This process
                ensures consistent quality, accurate mix design, and reduced material
                wastage, making it ideal for large-scale and time-sensitive construction
                projects.
              </p>

              <p
                style={{
                  color: "#333333",
                  fontFamily: "Roboto",
                  fontSize: "16px",
                  lineHeight: "28px",
                  margin: "0px",
                }}
              >
                At Jha Builders &amp; Suppliers, our Ready-Mix Concrete is produced using high-grade
                raw materials and advanced batching systems. It helps speed up
                construction, ensures strength and durability, and minimizes labor and
                on-site mixing errors, providing a reliable solution for infrastructure
                development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Batch Mix Asphalt Plant Section */}
      <section
        className="w-full bg-white"
        style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}
      >
        <div className="mx-auto max-w-7xl px-6 pb-[80px] sm:px-8 lg:px-4 lg:pb-[120px]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Left content */}
            <div className="w-full px-3">
              {/* Yellow line */}
              <span
                className="mb-6 block"
                style={{ width: "65px", height: "5px", backgroundColor: "#FFB703" }}
              ></span>

              <h2
                className="font-bold"
                style={{
                  color: "#010D14",
                  fontFamily: '"Playfair Display", serif',
                  fontSize: "clamp(26px, 4vw, 33px)",
                  padding: "0px 0px 30px 0px",
                }}
              >
                Batch Mix Asphalt Plant
              </h2>

              <p
                style={{
                  color: "#333333",
                  fontFamily: "Roboto",
                  fontSize: "16px",
                  lineHeight: "28px",
                  margin: "0px 0px 25px 0px",
                }}
              >
                A Batch Mix Asphalt Plant produces asphalt in individual batches, allowing
                precise control over the mix quality and composition. This process is
                preferred for projects requiring varied specifications and high-quality
                output, such as highways and urban roads.
              </p>

              <p
                style={{
                  color: "#333333",
                  fontFamily: "Roboto",
                  fontSize: "16px",
                  lineHeight: "28px",
                  margin: "0px",
                }}
              >
                Our asphalt plants are equipped with modern technology and automated
                systems to ensure uniform heating, accurate aggregate mixing, and
                compliance with industry standards. The result is a strong, long-lasting
                road surface that meets safety and performance demands.
              </p>
            </div>

            {/* Right image — bracket mirrored so it points away from the text */}
            <div className="group relative order-first w-full lg:order-last">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 -right-4 h-[62%] w-[55%] rounded-br-lg transition-all duration-500 ease-out group-hover:-bottom-5 group-hover:-right-5"
                style={{ border: "4px solid #FFB703", borderTop: "none", borderLeft: "none" }}
              />

              <div className="relative overflow-hidden rounded-lg shadow-xl ring-1 ring-black/5">
                <img
                  src="/images/plant/plants2.jpeg"
                  alt="Ammann batch mix asphalt plant"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transform-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="relative w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://www.jhapcompany.com/assets/images/bg/cta-bg.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-[#0b1420]/70"></div>

        <div
          className="relative mx-auto max-w-7xl px-6 text-center sm:px-8 lg:px-4"
          style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px", padding: "120px 10px" }}
        >
          <span
            className="block font-bold uppercase"
            style={{ color: "#FFB703", fontFamily: "Roboto", fontSize: "16px", margin: "0px 0px 10px 0px" }}
          >
            Let&rsquo;s Connect
          </span>

          <h2
            className="font-bold"
            style={{
              color: "#FFFFFF",
              fontFamily: '"Playfair Display", serif',
              fontSize: "clamp(30px, 6vw, 42px)",
              padding: "0px 0px 20px 0px",
            }}
          >
            Have any upcoming project?
          </h2>

          <Button as="link" to="/contact" size="lg">
            Get Started
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
