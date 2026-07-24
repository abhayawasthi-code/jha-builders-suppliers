import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHero from "../components/PageHero";
import Button from "../components/Button";

const services = [
  {
    title: "Highway Infrastructure Development",
    img: "https://www.jhapcompany.com/assets/images/services/services-single/highway.jpg",
    icon: "https://www.jhapcompany.com/assets/images/process/style3/icons/p1.png",
    desc: "We specialize in developing durable and efficient highway systems that support long-term growth and connectivity.",
  },
  {
    title: "Road Construction",
    img: "https://www.jhapcompany.com/assets/images/services/services-single/road-construction.jpg",
    icon: "https://www.jhapcompany.com/assets/images/process/style3/icons/p2.png",
    desc: "Our team delivers high-quality road construction services using modern techniques to ensure strength and longevity.",
  },
  {
    title: "Bridge Building",
    img: "https://www.jhapcompany.com/assets/images/services/services-single/bridges.jpg",
    icon: "https://www.jhapcompany.com/assets/images/process/style3/icons/p3.png",
    desc: "We construct safe, reliable bridges with a focus on engineering precision and structural integrity.",
  },
  {
    title: "Road Maintenance",
    img: "https://www.jhapcompany.com/assets/images/services/services-single/road-maintainence.jpg",
    icon: "https://www.jhapcompany.com/assets/images/process/style3/icons/p4.png",
    desc: "Regular road maintenance services help extend infrastructure life and ensure safety for all commuters.",
  },
  {
    title: "Projects Planning",
    img: "https://www.jhapcompany.com/assets/images/services/main-home/main-img/servic-5.jpg",
    icon: "https://www.jhapcompany.com/assets/images/process/style3/icons/p1.png",
    desc: "Our expert planning ensures timely execution, budget control, and quality across all infrastructure projects.",
  },
  {
    title: "Bio Minning",
    img: "https://www.jhapcompany.com/assets/images/services/services-single/bio-mining.jpg",
    icon: "https://www.jhapcompany.com/assets/images/process/style3/icons/p2.png",
    desc: "We offer eco-friendly bio mining solutions for effective waste management and land recovery.",
  },
];

const processSteps = [
  {
    no: "01",
    title: "Planning",
    icon: "https://www.jhapcompany.com/assets/images/process/style3/icons/p1.png",
    desc: "We begin every project with detailed planning to ensure clarity, efficiency, and alignment with client goals.",
  },
  {
    no: "02",
    title: "Design",
    icon: "https://www.jhapcompany.com/assets/images/process/style3/icons/p2.png",
    desc: "Our expert designers create practical and innovative infrastructure layouts tailored to project needs.",
  },
  {
    no: "03",
    title: "Development",
    icon: "https://www.jhapcompany.com/assets/images/process/style3/icons/p3.png",
    desc: "We execute projects with precision, focusing on quality construction and adherence to timelines.",
  },
  {
    no: "04",
    title: "Deliver",
    icon: "https://www.jhapcompany.com/assets/images/process/style3/icons/p4.png",
    desc: "Timely and successful project delivery is our priority, ensuring client satisfaction and long-term performance.",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <PageHero
        eyebrow="What we do"
        title="Our"
        accent="Services"
        crumb="Our Services"
        subtitle="Comprehensive infrastructure solutions from planning to delivery — built for quality, durability and sustainability."
        wedgeColor="#E8EAEE"
      />

      {/* Services Cards */}
      <section
        className="w-full"
        style={{
          backgroundColor: "#E8EAEE",
          color: "#333333",
          fontFamily: "Roboto",
          fontSize: "16px",
        }}
      >
        <div className="mx-auto max-w-7xl px-6 py-[80px] sm:px-8 lg:px-4 lg:py-[120px]">
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((item, i) => (
              <article
                key={item.title}
                className="group relative overflow-hidden rounded-lg bg-[#0b1420] shadow-sm transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-2xl motion-reduce:transform-none motion-reduce:transition-none"
              >
                {/* Photo — drifts in slowly on hover */}
                <img
                  src={item.img}
                  alt={item.title}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07] motion-reduce:transform-none"
                />

                {/* Scrim — always dark enough to read the title, deepens on hover */}
                <div
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{
                    background:
                      "linear-gradient(to top, #0b1420 0%, rgba(11,20,32,0.72) 34%, rgba(11,20,32,0.10) 70%, rgba(11,20,32,0.35) 100%)",
                  }}
                />
                <div
                  className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "linear-gradient(to top, #0b1420 0%, rgba(11,20,32,0.90) 55%, rgba(11,20,32,0.55) 100%)",
                  }}
                />

                {/* Ghost index */}
                <span
                  className="pointer-events-none absolute right-5 top-3 font-bold leading-none transition-all duration-500 group-hover:opacity-[0.28]"
                  style={{
                    color: "#FFFFFF",
                    opacity: 0.16,
                    fontFamily: '"Playfair Display", serif',
                    fontSize: "58px",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Gold icon chip — lifts and squares off on hover */}
                <div
                  className="absolute left-5 top-5 flex items-center justify-center rounded-md transition-all duration-500 ease-out group-hover:-translate-y-0.5 group-hover:rounded-xl motion-reduce:transform-none"
                  style={{ width: "58px", height: "58px", backgroundColor: "#FFB703" }}
                >
                  <img src={item.icon} alt="" className="h-[30px] w-[30px] object-contain" />
                </div>

                {/* Copy — description unrolls from zero height */}
                <div className="absolute inset-x-0 bottom-0" style={{ padding: "26px 26px 28px" }}>
                  <span
                    className="mb-4 block transition-all duration-500 ease-out group-hover:w-[56px]"
                    style={{ width: "28px", height: "3px", backgroundColor: "#FFB703" }}
                  />

                  <h3
                    className="font-bold"
                    style={{
                      color: "#FFFFFF",
                      fontFamily: "Roboto, sans-serif",
                      fontSize: "20px",
                      lineHeight: "1.35",
                    }}
                  >
                    {item.title}
                  </h3>

                  <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr]">
                    <div className="overflow-hidden">
                      <p
                        className="opacity-0 transition-opacity duration-500 delay-100 group-hover:opacity-100"
                        style={{
                          color: "rgba(255,255,255,0.82)",
                          fontFamily: "Roboto",
                          fontSize: "15px",
                          lineHeight: "25px",
                          paddingTop: "12px",
                        }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Gold underline that draws across the foot of the card */}
                <span
                  className="absolute inset-x-0 bottom-0 origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transform-none"
                  style={{ height: "4px", backgroundColor: "#FFB703" }}
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Working Process CTA Banner */}
      <section
        className="relative w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://www.jhapcompany.com/assets/images/bg/konstruk-bg.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-[#0b1420]/30"></div>

        <div
          className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-4"
          style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}
        >
          <div className="flex flex-col items-center gap-10 py-[80px] lg:flex-row lg:justify-between lg:py-[115px] xl:pt-[150px]">
            {/* Left heading */}
            <div className="w-full px-3 text-center lg:w-2/3 lg:text-left">
              <h2
                className="font-bold"
                style={{
                  color: "#FFFFFF",
                  fontFamily: '"Playfair Display", serif',
                  fontSize: "clamp(28px, 5vw, 42px)",
                  lineHeight: 1.3,
                }}
              >
                Our working process - how we work for our customers
              </h2>
            </div>

            {/* Right button */}
            <div className="w-full px-3 text-center lg:w-1/3 lg:text-right">
              <Button as="link" to="/contact" size="lg">
                Get In Touch
              </Button>
            </div>
          </div>

          {/* 4-step process row */}
          <div className="relative pt-[30px] pb-[40px]">
            {/* dotted connector (desktop) */}
            <div className="pointer-events-none absolute left-0 right-0 top-[100px] hidden border-t border-dashed border-white/40 lg:block"></div>

            <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step) => (
                <div
                  key={step.no}
                  className="group flex flex-col items-center px-[33px] text-center"
                  style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}
                >
                  {/* Circle + number badge */}
                  <div className="relative mb-6" style={{ width: "140px", height: "140px" }}>
                    {/* Gold ring that expands out of the circle */}
                    <span
                      className="absolute inset-0 scale-90 rounded-full opacity-0 transition-all duration-500 ease-out group-hover:scale-110 group-hover:opacity-100 motion-reduce:transform-none"
                      style={{ border: "2px solid rgba(255,183,3,0.55)" }}
                    />

                    <div
                      className="flex h-full w-full items-center justify-center rounded-full transition-all duration-500 ease-out group-hover:-translate-y-1.5 motion-reduce:transform-none"
                      style={{ backgroundColor: "#FFFFFF" }}
                    >
                      <img
                        src={step.icon}
                        alt={step.title}
                        className="h-[40px] w-[40px] object-contain transition-transform duration-500 ease-out group-hover:scale-110 motion-reduce:transform-none"
                      />
                    </div>

                    <span
                      className="absolute -bottom-1 left-0 flex items-center justify-center rounded-full transition-transform duration-500 ease-out group-hover:scale-110 motion-reduce:transform-none"
                      style={{
                        width: "50px",
                        height: "50px",
                        backgroundColor: "#FFB703",
                        color: "#010D14",
                        fontFamily: "Roboto",
                        fontSize: "18px",
                        fontWeight: 700,
                      }}
                    >
                      {step.no}
                    </span>
                  </div>

                  <h3
                    className="font-bold"
                    style={{
                      color: "#FFFFFF",
                      fontFamily: "Roboto, sans-serif",
                      fontSize: "20px",
                      margin: "0px 0px 10px 0px",
                    }}
                  >
                    {step.title}
                  </h3>

                  <span
                    className="mx-auto mb-3 block w-0 transition-all duration-500 ease-out group-hover:w-[42px]"
                    style={{ height: "3px", backgroundColor: "#FFB703" }}
                  />

                  <p
                    style={{
                      color: "rgba(255,255,255,0.82)",
                      fontFamily: "Roboto",
                      fontSize: "16px",
                      lineHeight: "26px",
                    }}
                  >
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
