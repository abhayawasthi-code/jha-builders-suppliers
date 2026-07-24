import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CounterSection from "../components/CounterSection";

const iconBase = "https://www.jhapcompany.com/assets/images/services/main-home/main-icons";
const aboutServices = [
  {
    icon: `${iconBase}/construction.png`,
    title: "Road Construction",
    text: "We are specialized in Cement and Bituminous Road Construction in various important cities in Thane District.",
  },
  {
    icon: `${iconBase}/sports-complex.png`,
    title: "Sports Complex",
    text: "We have pursued a project on Construction of Balasaheb Thakeray Mini stadium cum Sports complex with commercial facilities.",
  },
  {
    icon: `${iconBase}/solid-waste.png`,
    title: "Solid Waste Management System",
    text: "We are specialized in Solid Waste management system and waste Disposal techniques by scientific methods using Bio- Mining process.",
  },
  {
    icon: `${iconBase}/building.png`,
    title: "Buildings",
    text: "We also Construct Buildings like Schools, Crematoriums, Vegetable Markets etc.",
  },
  {
    icon: `${iconBase}/man-power.png`,
    title: "Manpower",
    text: "We also Provide Labour supply and Manpower supply to various civil works.",
  },
  {
    icon: `${iconBase}/water-pipe.png`,
    title: "Pipeline Projects",
    text: "We handle pipeline projects with ESR & GSR of Water Supply Departments in Thane District.",
  },
  {
    icon: `${iconBase}/toilet.png`,
    title: "Toilets",
    text: "We Construct Public Toilets in a well organised system.",
  },
  {
    icon: `${iconBase}/repairing.png`,
    title: "Repairing",
    text: "We deal with Repairing and Improvement of roads.",
  },
  {
    icon: `${iconBase}/civil-work.png`,
    title: "Civil Works",
    text: "We participate in various civil works at the time of festivals.",
  },
  {
    icon: "https://www.jhapcompany.com/assets/images/services/style3/ser-icon6.png",
    title: "Renovation",
    text: "We deal with the Beautification and Renovation of Gardens by providing Equipments, preparing lawns etc.",
  },
  {
    icon: `${iconBase}/redeveloping.png`,
    title: "Redeveloping",
    text: "We are specialised in Repairing, Retrofitting, Strengthening and Redeveloping of Structures",
  },
  {
    icon: `${iconBase}/bridge.png`,
    title: "Bridges",
    text: "We deal with construction of Bridges also.",
  },
];

const aboutCounters = [
  { number: 750, suffix: "+", title: "Successfully Project" },
  { number: 15, suffix: "+", title: "Qualified Engineers" },
  { number: 15, suffix: "+", title: "Clients" },
  { number: 7, suffix: "+", title: "Years Experiance" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero — left-aligned split layout, unique to this page */}
      <section
        className="relative w-full overflow-hidden"
        style={{ background: "linear-gradient(115deg, #1B2A57 0%, #16224A 55%, #101A3A 100%)" }}
      >
        {/* Faint photo texture */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.18]"
          style={{
            backgroundImage:
              "url('https://www.jhapcompany.com/assets/images/breadcrumbs/inr-1.jpg')",
          }}
        />

        {/* Diagonal gold accent bars */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 hidden h-full w-[420px] lg:block"
          style={{
            background:
              "repeating-linear-gradient(115deg, rgba(255,183,3,0.16) 0px, rgba(255,183,3,0.16) 3px, transparent 3px, transparent 26px)",
          }}
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-[130px] pt-[90px] sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:px-10 lg:pb-[150px] lg:pt-[110px]">
          {/* Left — title block */}
          <div>
            {/* Eyebrow */}
            <div className="flex items-center gap-4">
              <span className="block h-[3px] w-[46px] shrink-0" style={{ backgroundColor: "#FFB703" }} />
              <span
                className="font-bold uppercase"
                style={{ color: "#FFB703", fontFamily: "Roboto", fontSize: "14px", letterSpacing: "3px" }}
              >
                Who We Are
              </span>
            </div>

            <h1
              className="font-bold"
              style={{
                color: "#FFFFFF",
                fontFamily: '"Playfair Display", serif',
                fontSize: "clamp(38px, 7vw, 68px)",
                lineHeight: "1.08",
                margin: "22px 0px 0px 0px",
              }}
            >
              Building trust,
              <br />
              <span style={{ color: "#FFB703" }}>project by project.</span>
            </h1>

            <p
              className="max-w-xl"
              style={{
                color: "rgba(255,255,255,0.72)",
                fontFamily: "Roboto",
                fontSize: "17px",
                lineHeight: "1.85",
                margin: "26px 0px 0px 0px",
              }}
            >
              An ISO 9001:2015 certified civil construction firm delivering roads, bridges,
              stadiums and public infrastructure across Maharashtra and West Bengal.
            </p>

            {/* Breadcrumb — minimal, inline */}
            <nav
              className="flex items-center gap-3"
              style={{ margin: "38px 0px 0px 0px", fontFamily: "Roboto", fontSize: "14px" }}
            >
              <Link
                to="/home"
                className="transition-colors hover:text-[#FFB703]"
                style={{ color: "rgba(255,255,255,0.65)" }}
              >
                Home
              </Link>
              <span
                className="inline-block rounded-full"
                style={{ width: "6px", height: "6px", backgroundColor: "#FFB703" }}
              />
              <span style={{ color: "#FFFFFF" }}>About Us</span>
            </nav>
          </div>

          {/* Right — stat cluster */}
          <div className="flex flex-col gap-4">
            {[
              { value: "266+", label: "Projects Delivered" },
              { value: "05+", label: "Qualified Engineers" },
              { value: "ISO", label: "9001:2015 Certified" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex items-baseline gap-5 backdrop-blur-sm transition-transform duration-300 hover:translate-x-1"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  borderLeft: "3px solid #FFB703",
                  padding: "22px 26px",
                }}
              >
                <span
                  className="font-bold"
                  style={{
                    color: "#FFFFFF",
                    fontFamily: '"Playfair Display", serif',
                    fontSize: "clamp(26px, 4vw, 34px)",
                    minWidth: "92px",
                  }}
                >
                  {stat.value}
                </span>
                <span
                  className="uppercase"
                  style={{
                    color: "rgba(255,255,255,0.75)",
                    fontFamily: "Roboto",
                    fontSize: "13px",
                    letterSpacing: "1.5px",
                  }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Angled white wedge into the next section */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[70px] bg-white lg:h-[90px]"
          style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }}
        />
      </section>

      {/* Who We Are Section */}
      <section
        className="w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://www.jhapcompany.com/assets/images/bg/about-bg.jpg')",
          color: "#333333",
          fontFamily: "Roboto",
          fontSize: "16px",
        }}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-[70px] sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-[120px]">

          {/* Left Image */}
          <div className="relative w-full max-w-[571px]">
            {/* Gold accent frame, offset behind the photo */}
            <span
              aria-hidden="true"
              className="absolute -bottom-5 -left-5 hidden h-[70%] w-[60%] sm:block"
              style={{ border: "5px solid #FFB703", borderTop: "none", borderRight: "none" }}
            />
            <span
              aria-hidden="true"
              className="absolute -right-5 -top-5 hidden h-[45%] w-[45%] sm:block"
              style={{ border: "5px solid #010D14", borderBottom: "none", borderLeft: "none" }}
            />

            <img
              // src="https://www.jhapcompany.com/assets/images/about/about.png"
              src="/images/about/bridge.jpeg"
              alt="About Jha Builders & Suppliers"
              className="relative aspect-[571/500] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
              style={{
                // Angled top-left and bottom-right corners
                clipPath:
                  "polygon(14% 0, 100% 0, 100% 86%, 86% 100%, 0 100%, 0 14%)",
              }}
            />
          </div>

          {/* Right Content */}
          <div className="text-left">
            {/* Label */}
            <span
              className="flex items-center font-bold uppercase"
              style={{ color: "#010D14", fontFamily: "Roboto", fontSize: "16px", margin: "0px 0px 10px 0px" }}
            >
              <img
                src="https://www.jhapcompany.com/assets/images/shape-1.png"
                alt=""
                style={{ width: "15px", height: "15px", margin: "0px 7px 0px 0px" }}
              />
              Who We Are
            </span>

            {/* Heading */}
            <h2
              className="font-bold"
              style={{
                color: "#010D14",
                fontFamily: '"Playfair Display", serif',
                fontSize: "clamp(30px, 5vw, 42px)",
                lineHeight: 1.2,
                padding: "0px 0px 20px 0px",
              }}
            >
              Making Your Vision a Reality from the Ground Up
            </h2>

            {/* Paragraphs */}
            <div style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px", lineHeight: "26px" }}>
              <p style={{ padding: "0px 0px 37px 0px" }}>
                <strong>Jha Builders &amp; Suppliers</strong> is a construction and
                infrastructure company committed to delivering modern, reliable, and
                high-quality construction solutions. We undertake a wide range of
                projects, from residential developments to large-scale infrastructure
                works.
              </p>
              <p style={{ padding: "0px 0px 37px 0px" }}>
                We specialize in{" "}
                <strong>
                  modern residential projects, urban redevelopment, luxury residential
                  villas, road construction, bridge works, and solar &amp; electrical
                  projects
                </strong>
                . Our experienced team focuses on maintaining high standards of quality,
                safety, and timely project completion.
              </p>
              <p style={{ padding: "0px 0px 37px 0px" }}>
                At <strong>Jha Builders &amp; Suppliers</strong>, our goal is to provide
                durable and dependable construction solutions through modern technology,
                quality materials, skilled professionals, and efficient project
                management. We believe in building{" "}
                <strong>trust, quality, and long-term relationships</strong> with our
                clients &mdash; every project handled with complete responsibility and
                attention to detail.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Vision & Values Section */}
      <section
        className="w-full bg-white"
        style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-[70px] sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-[120px]">

          {/* Left Image */}
          <div className="w-full">
            <img
              // src="https://www.jhapcompany.com/assets/images/about/vision-values.jpg"
              src="/images/about/team.jpeg"
              alt="Our Vision & Values"
              className="aspect-[576/405] w-full max-w-[576px] rounded-[26px] object-cover shadow-lg lg:rounded-none lg:shadow-none"
            />
          </div>

          {/* Right Content */}
          <div className="text-left">
            {/* Yellow line */}
            <span
              className="mb-6 block"
              style={{ width: "65px", height: "5px", backgroundColor: "#FFB703" }}
            ></span>

            {/* Heading */}
            <h2
              className="font-bold uppercase"
              style={{
                color: "#010D14",
                fontFamily: '"Playfair Display", serif',
                fontSize: "clamp(26px, 4vw, 33px)",
                padding: "0px 0px 30px 0px",
              }}
            >
              Our Vision &amp; Values
            </h2>

            {/* Paragraphs */}
            <div style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px", lineHeight: "26px" }}>
              <p style={{ padding: "0px 0px 25px 0px" }}>
                <strong>Jha Builders &amp; Suppliers</strong>&rsquo;s vision is to be a
                leading name in construction and infrastructure &mdash; from modern
                residential projects and urban redevelopment to road construction, bridge
                works, and solar &amp; electrical projects &mdash; while holding the
                highest standards of safety, quality, and cost effectiveness on every
                site.
              </p>
              <p style={{ padding: "0px 0px 25px 0px" }}>
                Our success comes from our people, who strive to continuously innovate new
                ideas and technologies in working, adapt to local markets and hone their
                skills.
              </p>
              <p style={{ padding: "0px 0px 25px 0px" }}>
                Through this strategy, Our company will continue to grow and increase
                profitability
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Counter Section */}
      <CounterSection counters={aboutCounters} />

      {/* Specialization / Services Section */}
      <section
        className="w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://www.jhapcompany.com/assets/images/bg/double-sec-bg.png')",
          color: "#333333",
          fontFamily: "Roboto",
          fontSize: "16px",
        }}
      >
        <div className="mx-auto max-w-7xl px-6 py-[70px] sm:px-8 lg:px-3 lg:py-[120px]">

          {/* Heading */}
          <div className="text-center">
            <span
              className="block font-bold uppercase"
              style={{ color: "#FFB703", fontFamily: "Roboto", fontSize: "15px", margin: "0px 0px 5px 0px", letterSpacing: "1px" }}
            >
              Specialization
            </span>
            <h2
              className="font-bold"
              style={{
                color: "#010D14",
                fontFamily: '"Playfair Display", serif',
                fontSize: "clamp(28px, 5vw, 42px)",
                lineHeight: 1.2,
                padding: "0px 0px 25px 0px",
              }}
            >
              Our experts offer a full range contracting services
            </h2>
            {/* heading dashes */}
            <div className="flex items-center justify-center gap-2">
              <span className="block" style={{ width: "12px", height: "4px", backgroundColor: "#FFB703" }}></span>
              <span className="block" style={{ width: "65px", height: "4px", backgroundColor: "#FFB703" }}></span>
            </div>
          </div>

          {/* Cards */}
          <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
            {aboutServices.map((item) => (
              <div key={item.title} className="flex gap-6" style={{ marginBottom: "0px" }}>
                <img
                  src={item.icon}
                  alt={item.title}
                  className="h-[70px] w-[70px] shrink-0 object-contain"
                />
                <div className="text-left">
                  <h3
                    className="font-bold"
                    style={{ color: "#010D14", fontFamily: "Roboto, sans-serif", fontSize: "20px", margin: "0px 0px 10px 0px" }}
                  >
                    {item.title}
                  </h3>
                  <p style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px", lineHeight: "26px" }}>
                    {item.text}
                  </p>
                  <span
                    className="mt-5 block"
                    style={{ width: "47px", height: "4px", backgroundColor: "#FFB703" }}
                  ></span>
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
