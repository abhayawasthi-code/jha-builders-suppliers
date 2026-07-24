import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import CounterSection from "../components/CounterSection";
import Button from "../components/Button";

const slides = [
  {
    image: "/images/home/banner/slider1.jpg",
    imageDesktop: "/images/home/banner/slider1.jpg",
    alt: "Delivering quality infrastructure",
    eyebrow: "Delivering Quality",
    title: "Infrastructure",
    subtitle: "From highways to stadiums",
    path: "/projects",
  },
  {
    image: "/images/home/banner/slider2.jpg",
    imageDesktop: "/images/home/banner/slider2.jpg",
    alt: "Trusted infrastructure partner",
    eyebrow: "Trusted",
    title: "Infrastructure",
    subtitle: "Partner for government and private projects",
    path: "/about",
  },
  {
    image: "/images/home/banner/slider3.jpg",
    imageDesktop: "/images/home/banner/slider3.jpg",
    alt: "Civil construction and government projects",
    eyebrow: "Your Trusted Partner In",
    title: "Civil Construction",
    subtitle: "& government projects",
    path: "/services",
  },
];

const aboutSlides = [
  // "https://www.jhapcompany.com/assets/images/about/home-3.jpg",
  // "https://www.jhapcompany.com/assets/images/about/home-2.jpg",
  // "https://www.jhapcompany.com/assets/images/about/home-1.jpg",
  "/images/home/jcb1.jpeg",
  "/images/home/Jcb2.jpeg",
  "/images/home/jcb3.jpeg",
  "/images/home/jcb4.jpeg",
  "/images/home/jcb5.jpeg",
  "/images/home/jcb6.jpeg",
];

const specializations = [
  {
    icon: "https://www.jhapcompany.com/assets/images/services/main-home/main-icons/road-construction.png",
    title: "Road Construction",
    text: "We are specialized in Cement and Bituminous Road Construction in various important cities in Thane District.",
  },
  {
    icon: "https://www.jhapcompany.com/assets/images/services/main-home/main-icons/sports-complex.png",
    title: "Sports Complex",
    text: "We have pursued a project on Construction of Balasaheb Thakeray Mini stadium cum Sports complex with commercial facilities.",
  },
  {
    icon: "https://www.jhapcompany.com/assets/images/services/main-home/main-icons/solid-waste.png",
    title: "Solid Management System",
    text: "We are specialized in Solid Waste management system and waste Disposal techniques by scientific methods using Bio- Mining process.",
  },
  {
    icon: "https://www.jhapcompany.com/assets/images/services/main-home/main-icons/building.png",
    title: "Buildings",
    text: "We also Construct Buildings like Schools, Crematoriums, Vegetable Markets etc.",
  },
  {
    icon: "https://www.jhapcompany.com/assets/images/services/main-home/main-icons/man-power.png",
    title: "Manpower",
    text: "We also Provide Labour supply and Manpower supply to various civil works.",
  },
  {
    icon: "https://www.jhapcompany.com/assets/images/services/main-home/main-icons/water-pipe.png",
    title: "Pipeline Projects",
    text: "We handle pipeline projects with ESR & GSR of Water Supply Departments in Thane District.",
  },
  {
    icon: "https://www.jhapcompany.com/assets/images/services/main-home/main-icons/toilet.png",
    title: "Toilets",
    text: "We Construct Public Toilets in a well organised system.",
  },
  {
    icon: "https://www.jhapcompany.com/assets/images/services/main-home/main-icons/repairing.png",
    title: "Repairing",
    text: "We deal with Repairing and Improvement of roads.",
  },
  {
    icon: "https://www.jhapcompany.com/assets/images/services/main-home/main-icons/civil-work.png",
    title: "Civil Works",
    text: "We participate in various civil works at the time of festivals.",
  },
];

// The slider moves 3 cards at a time
const SPEC_PER_PAGE = 3;
const specPages = Array.from(
  { length: Math.ceil(specializations.length / SPEC_PER_PAGE) },
  (_, i) => specializations.slice(i * SPEC_PER_PAGE, i * SPEC_PER_PAGE + SPEC_PER_PAGE)
);

const counters = [
  { number: 266, suffix: "+", title: "Successfully Project" },
  { number: 5, suffix: "+", title: "Qualified Engineers" },
  { number: 5, suffix: "+", title: "Clients" },
  { number: 2, suffix: "+", title: "Years Experiance" },
];

// Revenue by financial year, in crore. One series — one colour.
const financialChart = [
  { year: "2020-21", value: 31.3 },
  { year: "2021-22", value: 75.99 },
  { year: "2022-23", value: 107.24 },
  { year: "2023-24", value: 103.51 },
  { year: "2024-25", value: 168.14 },
];

// Chart geometry — a plain SVG column chart, no charting library needed.
const CHART = {
  w: 560,
  h: 360,
  left: 52,
  right: 16,
  top: 26,
  bottom: 58,
  yMax: 200,
  barW: 24,
  series: "#2B4BA8", // brand navy, stepped up to clear contrast on white
};

const plotW = CHART.w - CHART.left - CHART.right;
const plotH = CHART.h - CHART.top - CHART.bottom;
const band = plotW / financialChart.length;
const baseline = CHART.top + plotH;
const yTicks = [0, 50, 100, 150, 200];

const barX = (i) => CHART.left + band * i + (band - CHART.barW) / 2;
const barH = (v) => (v / CHART.yMax) * plotH;
const tickY = (t) => baseline - (t / CHART.yMax) * plotH;

// Column with a 4px rounded cap and square feet on the baseline.
const columnPath = (i, v) => {
  const x = barX(i);
  const h = barH(v);
  const y = baseline - h;
  const w = CHART.barW;
  const r = 4;
  return `M${x},${baseline} L${x},${y + r} Q${x},${y} ${x + r},${y} L${x + w - r},${y} Q${x + w},${y} ${x + w},${y + r} L${x + w},${baseline} Z`;
};

const growthMultiple = financialChart[financialChart.length - 1].value / financialChart[0].value;

// Bar width is the real share of the best year, so the bars cannot misstate the figures.
const peakRevenue = Math.max(...financialChart.map((d) => d.value));

const projectImages = [
  {
    // img: "https://www.jhapcompany.com/assets/images/project/style1/vegetable-market.jpg",
    img: "/images/home/project/home.jpeg",
    subtitle: "Market",
    title: "Vegetable Market Construction",
  },
  {
    // img: "https://www.jhapcompany.com/assets/images/project/style1/bio-mining.jpg",
    img: "/images/home/project/road.jpeg",
    subtitle: "Resource Recovery and Scientific Rejects Disposal",
    title: "Biomining Work",
  },
  {
    // img: "https://www.jhapcompany.com/assets/images/project/style1/bridge.jpg",
    img: "/images/home/project/stadium.jpeg",
    subtitle: "Construction",
    title: "Roof Top work",
  },
  {
    // img: "https://www.jhapcompany.com/assets/images/project/style1/hospital.jpg",
    img: "/images/home/project/hospital.jpeg",
    subtitle: "Structural Strengthening Of Chhatrapati Shivaji Maharaj Hospital",
    title: "Hospital",
  },
  {
    img: "/images/home/project/flat.jpeg",
    subtitle: "Modern Residential Apartments",
    title: "Residential Flats",
  },
  {
    img: "/images/home/project/vila.jpeg",
    subtitle: "Luxury Residential Development",
    title: "Villa Project",
  },
  {
    img: "/images/home/project/school.jpeg",
    subtitle: "Educational Institution Building",
    title: "School Construction",
  },
  {
    img: "/images/home/project/LM Satellites solar.jpeg",
    subtitle: "Solar & Electrical Installation",
    title: "LM Satellites Solar",
  },
];

// The project slider moves 4 cards at a time
const PROJECTS_PER_PAGE = 4;
const projectPages = Array.from(
  { length: Math.ceil(projectImages.length / PROJECTS_PER_PAGE) },
  (_, i) =>
    projectImages.slice(i * PROJECTS_PER_PAGE, i * PROJECTS_PER_PAGE + PROJECTS_PER_PAGE)
);

const featureVideos = [
  "https://www.youtube.com/embed/_PMEkAcSBq4?autoplay=1&mute=1&loop=1&playlist=_PMEkAcSBq4&controls=1",
  "https://www.youtube.com/embed/tG-KrJpbFXw?autoplay=1&mute=1&loop=1&playlist=tG-KrJpbFXw&controls=1",
];

const whatWeDo = [
  { img: "/images/home/what/house.jpeg", title: "Modern Residential" },
  { img: "/images/home/what/Urban Redevelopment.jpeg", title: "Urban Redevelopment" },
  { img: "/images/home/what/rvila.jpeg", title: "Luxury Residential Villa" },
  { img: "/images/home/what/rroad.jpeg", title: "Road Construction" },
  { img: "/images/home/what/rbridge.jpeg", title: "Bridge Works" },
  { img: "/images/home/what/rSolar energy.jpeg", title: "Solar and Electrical Projects" },
];

const clients = [
  { logo: "https://www.jhapcompany.com/assets/images/shop/dept-logo.png", title: "Dept" },
  { logo: "https://www.jhapcompany.com/assets/images/shop/kbmc.png", title: "KBMC" },
  { logo: "https://www.jhapcompany.com/assets/images/shop/kdmc.png", title: "KDMC" },
  { logo: "https://www.jhapcompany.com/assets/images/shop/krcl.png", title: "KRCL" },
  { logo: "https://www.jhapcompany.com/assets/images/shop/midc.png", title: "MIDC" },
  { logo: "https://www.jhapcompany.com/assets/images/shop/mmrda-logo.png", title: "MMRDA" },
  { logo: "https://www.jhapcompany.com/assets/images/shop/umc.png", title: "UMC" },
  { logo: "https://www.jhapcompany.com/assets/images/shop/tmc.png", title: "TMC" },
  { logo: "https://www.jhapcompany.com/assets/images/shop/murbad.png", title: "Murbad" },
  { logo: "https://www.jhapcompany.com/assets/images/shop/nhm-maharashtra-Logo.png", title: "NHM Maharashtra" },
  { logo: "https://www.jhapcompany.com/assets/images/shop/pmgsy.png", title: "PMGSY" },
  { logo: "https://www.jhapcompany.com/assets/images/shop/pwd.png", title: "PWD" },
  { logo: "https://www.jhapcompany.com/assets/images/shop/rwd-Bihar.png", title: "RWD Bihar" },
];

const constructionBg = "https://www.jhapcompany.com/assets/images/bg/konstruk-bg.jpg";
const processItems = [
  {
    number: "01",
    title: "Planning",
    icon: "https://www.jhapcompany.com/assets/images/process/style3/icons/p1.png",
    text: "We begin every project with detailed planning to ensure clarity, efficiency, and alignment with client goals.",
  },
  {
    number: "02",
    title: "Design",
    icon: "https://www.jhapcompany.com/assets/images/process/style3/icons/p2.png",
    text: "Our expert designers create practical and innovative infrastructure layouts tailored to project needs.",
  },
  {
    number: "03",
    title: "Development",
    icon: "https://www.jhapcompany.com/assets/images/process/style3/icons/p3.png",
    text: "We execute projects with precision, focusing on quality construction and adherence to timelines.",
  },
  {
    number: "04",
    title: "Delivery",
    icon: "https://www.jhapcompany.com/assets/images/process/style3/icons/p4.png",
    text: "We complete every project with careful checks, smooth handover, and dependable client support.",
  },
];

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeAbout, setActiveAbout] = useState(0);
  const [activeBar, setActiveBar] = useState(null);
  const [showFinancialTable, setShowFinancialTable] = useState(false);
  const [specPage, setSpecPage] = useState(0);
  const [projectPage, setProjectPage] = useState(0);
  const [activeClient, setActiveClient] = useState(0);
  const clientPaused = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveAbout((current) => (current + 1) % aboutSlides.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      if (clientPaused.current) return;
      setActiveClient((current) => (current + 1) % clients.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const showPreviousSlide = () => {
    setActiveSlide((current) => (current - 1 + slides.length) % slides.length);
  };

  const showNextSlide = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="mx-auto w-full text-center">
        <section className="w-full">
          <div className="relative overflow-hidden bg-white">
            <Link to={slides[activeSlide].path} aria-label="Open banner page" className="block leading-none">
              <picture className="block">
                <source
                  media="(min-width: 768px)"
                  srcSet={slides[activeSlide].imageDesktop}
                />
                <img
                  src={slides[activeSlide].image}
                  alt={slides[activeSlide].alt}
                  className="block aspect-[5/6] w-full object-cover md:aspect-[32/13]"
                />
              </picture>

              {/* Text panel over the banner */}
              <div className="absolute inset-0 flex items-center">
                {/* Navy wash, strongest on the left where the text sits */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(100deg, #16224AF2 0%, #16224AD9 35%, #16224A66 60%, transparent 85%)",
                  }}
                />

                <div
                  key={activeSlide}
                  className="relative mx-auto w-full max-w-7xl px-6 text-left sm:px-8 lg:px-10"
                >
                  <div className="max-w-xl animate-[fadeUp_0.8s_ease-out]">
                    <span
                      className="mb-3 inline-block uppercase"
                      style={{
                        color: "#FFB703",
                        fontFamily: "Roboto",
                        fontSize: "clamp(12px, 2.6vw, 16px)",
                        fontWeight: 700,
                        letterSpacing: "3px",
                      }}
                    >
                      {slides[activeSlide].eyebrow}
                    </span>

                    <h1
                      className="font-bold uppercase text-white"
                      style={{
                        fontFamily: '"Playfair Display", serif',
                        fontSize: "clamp(30px, 7vw, 66px)",
                        lineHeight: 1.05,
                      }}
                    >
                      {slides[activeSlide].title}
                    </h1>

                    <span
                      className="mt-5 block"
                      style={{ width: "70px", height: "4px", backgroundColor: "#FFB703" }}
                    />

                    <p
                      className="mt-5"
                      style={{
                        color: "#E4E9F5",
                        fontFamily: "Roboto",
                        fontSize: "clamp(14px, 3.2vw, 21px)",
                        lineHeight: 1.5,
                      }}
                    >
                      {slides[activeSlide].subtitle}
                    </p>
                  </div>
                </div>
              </div>
            </Link>

            <button
              type="button"
              onClick={showPreviousSlide}
              className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center text-white transition focus:outline-none focus:ring-2 focus:ring-orange-400"
              aria-label="Previous slide"
            >
              <ChevronLeft strokeWidth={2.5} style={{ display: "inline-block", width: "2rem", height: "2rem" }} />
            </button>

            <button
              type="button"
              onClick={showNextSlide}
              className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center text-white transition focus:outline-none focus:ring-2 focus:ring-orange-400"
              aria-label="Next slide"
            >
              <ChevronRight strokeWidth={2.5} style={{ display: "inline-block", width: "2rem", height: "2rem" }} />
            </button>

            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
              {slides.map((slide, index) => (
                <button
                  key={`${slide.path}-${index}`}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  className={`h-2.5 rounded-full transition-all ${activeSlide === index
                      ? "w-6 bg-orange-500"
                      : "w-2.5 bg-white/90"
                    }`}
                  aria-label={`Show slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* About Us Section */}
      <section className="w-full bg-white pt-[120px] pb-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">

          {/* Left Image Slider */}
          <div className="relative w-full max-w-[576px] overflow-hidden">
            <div
              className="flex transition-transform duration-[1100ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
              style={{ transform: `translateX(-${activeAbout * 100}%)` }}
            >
              {aboutSlides.map((src) => (
                <img
                  key={src}
                  src={src}
                  alt="JHA construction equipment"
                  className="aspect-[6/5] w-full shrink-0 object-cover"
                />
              ))}
            </div>

            {/* Prev Arrow */}
            <button
              type="button"
              onClick={() =>
                setActiveAbout((c) => (c - 1 + aboutSlides.length) % aboutSlides.length)
              }
              className="absolute bottom-0 left-0 top-0 flex w-[15%] items-center justify-center text-white opacity-50 transition-opacity duration-150 hover:opacity-90"
              aria-label="Previous about image"
            >
              <ChevronLeft strokeWidth={2.5} style={{ display: "inline-block", width: "2rem", height: "2rem" }} />
            </button>

            {/* Next Arrow */}
            <button
              type="button"
              onClick={() => setActiveAbout((c) => (c + 1) % aboutSlides.length)}
              className="absolute bottom-0 right-0 top-0 flex w-[15%] items-center justify-center text-white opacity-50 transition-opacity duration-150 hover:opacity-90"
              aria-label="Next about image"
            >
              <ChevronRight strokeWidth={2.5} style={{ display: "inline-block", width: "2rem", height: "2rem" }} />
            </button>
          </div>

          {/* Right Content */}
          <div className="text-left">
            <div className="mb-6 flex items-center gap-4">
              <span className="h-[2px] w-12 bg-[#FFB703]"></span>
              <span className="text-sm font-bold uppercase tracking-wider text-[#010D14]">
                About Us
              </span>
            </div>

            <h2
              className="font-bold leading-tight text-[#010D14]"
              style={{
                fontFamily: '"Playfair Display", serif',
                fontSize: "clamp(26px, 6vw, 42px)",
                padding: "0px 0px 20px 0px",
              }}
            >
              Making Your Vision a Reality from the Ground Up
            </h2>

            <div
              className="mt-8"
              style={{
                color: "#333333",
                fontFamily: "Roboto",
                fontSize: "16px",
                lineHeight: "24px",
                fontWeight: 400,
              }}
            >
              <p style={{ padding: "0px 0px 20px 0px" }}>
                <strong>Jha Builders &amp; Suppliers</strong> is a construction and
                infrastructure company committed to delivering modern, reliable, and
                high-quality construction solutions. We undertake a wide range of
                projects, from residential developments to large-scale infrastructure
                works.
              </p>
              <p style={{ padding: "0px 0px 20px 0px" }}>
                We specialize in{" "}
                <strong>
                  modern residential projects, urban redevelopment, luxury residential
                  villas, road construction, bridge works, and solar &amp; electrical
                  projects
                </strong>
                . Our experienced team focuses on maintaining high standards of quality,
                safety, and timely project completion.
              </p>
              <p style={{ padding: "0px 0px 20px 0px" }}>
                At <strong>Jha Builders &amp; Suppliers</strong>, our goal is to provide
                durable and dependable construction solutions through modern technology,
                quality materials, skilled professionals, and efficient project
                management.
              </p>
              <p style={{ padding: "0px 0px 20px 0px" }}>
                We believe in building{" "}
                <strong>trust, quality, and long-term relationships</strong> with our
                clients. Every project is handled with complete responsibility, attention
                to detail, and a commitment to delivering the best possible results.
              </p>
            </div>

            <Button as="link" to="/about" size="lg" className="mt-10">
              Know More
              <ChevronRight strokeWidth={3} style={{ width: "1rem", height: "1rem" }} />
            </Button>
          </div>

        </div>
      </section>

      {/* Specialization Section */}
      <section
        className="w-full bg-cover bg-center bg-no-repeat pt-[120px] pb-24"
        style={{
          backgroundImage:
            "url('https://www.jhapcompany.com/assets/images/bg/double-sec-bg.png')",
        }}
      >
        <div className="mx-auto max-w-7xl px-6">

          {/* Heading */}
          <div className="text-center">
            <div className="mb-5 flex items-center justify-center gap-4">
              <span className="h-[2px] w-12 bg-[#FFB703]"></span>
              <span
                className="uppercase"
                style={{
                  color: "#010D14",
                  fontFamily: "Roboto",
                  fontSize: "16px",
                  margin: "0px 0px 10px 0px",
                }}
              >
                Specialization
              </span>
            </div>
            <h2
              className="font-bold leading-tight text-[#010D14]"
              style={{ fontFamily: '"Playfair Display", serif', fontSize: "clamp(26px, 6vw, 42px)" }}
            >
              Develop comprehensive solutions
              <br className="hidden sm:block" /> for each project.
            </h2>
          </div>

          {/* Cards — 3 at a time, slides by a full page */}
          <div className="mt-16 overflow-hidden">
            <div
              className="flex transition-transform duration-[1100ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
              style={{ transform: `translateX(-${specPage * 100}%)` }}
            >
              {specPages.map((page, pageIndex) => (
                <div
                  key={pageIndex}
                  className="grid w-full shrink-0 grid-cols-1 gap-8 md:grid-cols-3"
                >
                  {page.map((item) => (
              <div
                key={item.title}
                className="group relative overflow-hidden text-left shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
                style={{
                  backgroundColor: "#FFFFFF",
                  color: "#333333",
                  fontFamily: "Roboto",
                  fontSize: "16px",
                  padding: "50px 35px 43px 35px",
                }}
              >
                {/* Gold bar that fills in from the left on hover */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-[5px] w-0 transition-all duration-500 group-hover:w-full"
                  style={{ backgroundColor: "#FFB703" }}
                />

                <img
                  src={item.icon}
                  alt={item.title}
                  className="mb-8 h-[75px] w-[75px] object-contain transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110"
                />

                <h3
                  className="font-bold transition-colors duration-300 group-hover:text-[#FFB703]"
                  style={{
                    color: "#010D14",
                    fontFamily: "Roboto, sans-serif",
                    fontSize: "22px",
                    margin: "0px 0px 14px 0px",
                  }}
                >
                  {item.title}
                </h3>

                <p
                  style={{
                    color: "#333333",
                    fontFamily: "Roboto",
                    fontSize: "16px",
                    margin: "0px 0px 25px 0px",
                  }}
                >
                  {item.text}
                </p>

                <Button as="link" to="/contact" size="sm">
                  Know More
                  <i
                    className="fi fi-rr-arrow-small-right transition-transform duration-300 group-hover:translate-x-1"
                    style={{ paddingLeft: "3px" }}
                  />
                </Button>
              </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* The two yellow lines double as previous / next */}
          <div className="flex justify-center" style={{ margin: "40px 0px 0px 0px" }}>
            <button
              type="button"
              onClick={() => setSpecPage((p) => (p - 1 + specPages.length) % specPages.length)}
              aria-label="Previous services"
              className="transition-opacity duration-300 hover:opacity-70"
              style={{ padding: "10px 6px" }}
            >
              <span
                style={{
                  display: "block",
                  height: "8px",
                  width: "40px",
                  backgroundColor: "#FFB703",
                  borderRadius: "999px",
                }}
              />
            </button>

            <button
              type="button"
              onClick={() => setSpecPage((p) => (p + 1) % specPages.length)}
              aria-label="Next services"
              className="transition-opacity duration-300 hover:opacity-70"
              style={{ padding: "10px 6px" }}
            >
              <span
                style={{
                  display: "block",
                  height: "8px",
                  width: "14px",
                  backgroundColor: "#FFB703",
                  borderRadius: "999px",
                }}
              />
            </button>
          </div>

        </div>
      </section>

      {/* Counter Section */}
      <CounterSection counters={counters} />

      {/* Financial Graph Section */}
      <section
        className="w-full"
        style={{ backgroundColor: "#f3f3f3", paddingTop: "115px", paddingBottom: "120px" }}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">

          {/* Left */}
          <div className="text-left">
            <h2
              className="font-bold"
              style={{
                color: "#010D14",
                fontFamily: '"Playfair Display", serif',
                fontSize: "clamp(32px, 7vw, 60px)",
                padding: "0px 0px 27px 0px",
              }}
            >
              Financial Growth
            </h2>

            <p
              style={{
                color: "#333333CC",
                fontFamily: "Roboto",
                fontSize: "16px",
                lineHeight: "26px",
              }}
            >
              Jha Builders &amp; Suppliers has grown steadily over the past five years.
              Revenue rose from &#8377;31.3 Cr in 2020&#8211;21 to &#8377;168.14 Cr in
              2024&#8211;25 &mdash; a {growthMultiple.toFixed(1)}-fold increase that reflects
              our execution capability, an expanding project portfolio, and growing trust in
              our infrastructure services.
            </p>

            {/* Year-by-year revenue bars */}
            <div style={{ padding: "32px 0px 0px 0px" }}>
              {financialChart.map((d) => (
                <div key={d.year} style={{ marginBottom: "26px" }}>
                  <div className="mb-3 flex items-baseline justify-between">
                    <span
                      style={{ fontSize: "13px", fontWeight: 600, color: "#212121", fontFamily: "Roboto" }}
                    >
                      {d.year}
                    </span>
                    <span
                      style={{
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "#212121",
                        fontFamily: "Roboto",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      &#8377;{d.value} Cr
                    </span>
                  </div>
                  <div
                    className="relative w-full"
                    style={{ height: "8px", borderRadius: "4px", backgroundColor: "#E4E6EB" }}
                  >
                    <div
                      className="h-full"
                      style={{
                        width: `${(d.value / peakRevenue) * 100}%`,
                        borderRadius: "4px",
                        backgroundColor: CHART.series,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — revenue column chart */}
          <div className="w-full">
            <div
              className="relative w-full rounded-xl bg-white"
              style={{ padding: "26px 22px 18px", boxShadow: "0 1px 3px rgba(16,24,40,0.08)" }}
            >
              <h3
                className="font-semibold"
                style={{ color: "#010D14", fontFamily: "Roboto", fontSize: "17px" }}
              >
                Revenue by financial year
              </h3>
              <p style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "13px", paddingTop: "3px" }}>
                &#8377; in crore
              </p>

              <div className="relative mt-2">
              <svg
                viewBox={`0 0 ${CHART.w} ${CHART.h}`}
                className="h-auto w-full"
                role="img"
                aria-label="Column chart of revenue by financial year, rising from 31.3 crore in 2020-21 to 168.14 crore in 2024-25."
              >
                {/* Gridlines + y ticks — hairline, solid, recessive */}
                {yTicks.map((t) => (
                  <g key={t}>
                    <line
                      x1={CHART.left}
                      x2={CHART.w - CHART.right}
                      y1={tickY(t)}
                      y2={tickY(t)}
                      stroke="#E7E9EE"
                      strokeWidth="1"
                    />
                    <text
                      x={CHART.left - 12}
                      y={tickY(t) + 4}
                      textAnchor="end"
                      style={{
                        fill: "#8A94A6",
                        fontFamily: "Roboto",
                        fontSize: "12px",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {t}
                    </text>
                  </g>
                ))}

                {financialChart.map((d, i) => {
                  const isEdge = i === 0 || i === financialChart.length - 1;
                  const active = activeBar === i;
                  return (
                    <g key={d.year}>
                      <path
                        d={columnPath(i, d.value)}
                        fill={CHART.series}
                        opacity={activeBar === null || active ? 1 : 0.45}
                        style={{ transition: "opacity 200ms" }}
                      />

                      {/* Value on the cap — endpoints only, so labels stay readable */}
                      {isEdge && (
                        <text
                          x={barX(i) + CHART.barW / 2}
                          y={baseline - barH(d.value) - 10}
                          textAnchor="middle"
                          style={{
                            fill: "#010D14",
                            fontFamily: "Roboto",
                            fontSize: "13px",
                            fontWeight: 600,
                          }}
                        >
                          {d.value}
                        </text>
                      )}

                      {/* X label */}
                      <text
                        x={barX(i) + CHART.barW / 2}
                        y={baseline + 24}
                        textAnchor="middle"
                        style={{ fill: "#5A6472", fontFamily: "Roboto", fontSize: "12.5px" }}
                      >
                        {d.year}
                      </text>

                      {/* Hit area — full band, far bigger than the 24px column */}
                      <rect
                        x={CHART.left + band * i}
                        y={CHART.top}
                        width={band}
                        height={plotH}
                        fill="transparent"
                        onMouseEnter={() => setActiveBar(i)}
                        onMouseLeave={() => setActiveBar(null)}
                        onFocus={() => setActiveBar(i)}
                        onBlur={() => setActiveBar(null)}
                        tabIndex={0}
                        role="button"
                        aria-label={`${d.year}: ₹${d.value} crore`}
                        style={{ cursor: "pointer", outline: "none" }}
                      />
                    </g>
                  );
                })}

                {/* Baseline sits above the marks so column feet read crisp */}
                <line
                  x1={CHART.left}
                  x2={CHART.w - CHART.right}
                  y1={baseline}
                  y2={baseline}
                  stroke="#D4D8E0"
                  strokeWidth="1"
                />
              </svg>

              {/* Tooltip */}
              {activeBar !== null && (
                <div
                  className="pointer-events-none absolute z-10 -translate-x-1/2 rounded-md"
                  style={{
                    left: `${((barX(activeBar) + CHART.barW / 2) / CHART.w) * 100}%`,
                    top: `${((baseline - barH(financialChart[activeBar].value)) / CHART.h) * 100}%`,
                    marginTop: "38px",
                    backgroundColor: "#0F1836",
                    padding: "8px 12px",
                    boxShadow: "0 4px 12px rgba(16,24,40,0.18)",
                  }}
                >
                  <div style={{ color: "#FFFFFF", fontFamily: "Roboto", fontSize: "13px", fontWeight: 600 }}>
                    &#8377;{financialChart[activeBar].value} Cr
                  </div>
                  <div style={{ color: "#B9C0D0", fontFamily: "Roboto", fontSize: "11px" }}>
                    {financialChart[activeBar].year}
                  </div>
                </div>
              )}
              </div>

              {/* Table view — every value reachable without hover */}
              <button
                type="button"
                onClick={() => setShowFinancialTable((v) => !v)}
                className="transition-colors hover:text-[#2B4BA8]"
                style={{
                  color: "#5A6472",
                  fontFamily: "Roboto",
                  fontSize: "13px",
                  textDecoration: "underline",
                  marginTop: "6px",
                }}
              >
                {showFinancialTable ? "Hide table" : "View as table"}
              </button>

              {showFinancialTable && (
                <table className="mt-3 w-full" style={{ fontFamily: "Roboto", fontSize: "13px" }}>
                  <caption className="sr-only">Revenue by financial year, in crore</caption>
                  <thead>
                    <tr>
                      <th
                        className="text-left"
                        style={{ color: "#5A6472", fontWeight: 600, padding: "6px 0", borderBottom: "1px solid #E7E9EE" }}
                      >
                        Financial year
                      </th>
                      <th
                        className="text-right"
                        style={{ color: "#5A6472", fontWeight: 600, padding: "6px 0", borderBottom: "1px solid #E7E9EE" }}
                      >
                        Revenue (&#8377; Cr)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {financialChart.map((d) => (
                      <tr key={d.year}>
                        <td style={{ color: "#333333", padding: "6px 0", borderBottom: "1px solid #F1F2F5" }}>
                          {d.year}
                        </td>
                        <td
                          className="text-right"
                          style={{
                            color: "#010D14",
                            padding: "6px 0",
                            borderBottom: "1px solid #F1F2F5",
                            fontVariantNumeric: "tabular-nums",
                          }}
                        >
                          {d.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* Latest Project Section */}
      <section
        className="w-full bg-white"
        style={{
          color: "#333333",
          fontFamily: "Roboto",
          fontSize: "16px",
        }}
      >
        <div className="w-full px-5 py-[70px] sm:px-8 lg:px-[50px] lg:py-[120px]">
          {/* Heading */}
          <div
            className="text-center"
            style={{
              color: "#333333",
              fontFamily: "Roboto",
              fontSize: "16px",
              margin: "0px 0px 50px 0px",
            }}
          >
            <div className="mb-5 flex items-center justify-center gap-4">
              <span style={{ width: "50px", height: "2px", backgroundColor: "#FFB703" }}></span>
              <span
                className="uppercase"
                style={{ color: "#010D14", fontFamily: "Roboto", fontSize: "16px" }}
              >
                Latest Project
              </span>
            </div>
            <h2
              className="font-bold leading-tight text-[#010D14]"
              style={{ fontFamily: '"Playfair Display", serif', fontSize: "clamp(26px, 6vw, 42px)" }}
            >
              Our latest completed and
              <br className="hidden sm:block" /> running projects.
            </h2>
          </div>

          {/* Projects Images — 4 at a time */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-[1100ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
              style={{ transform: `translateX(-${projectPage * 100}%)` }}
            >
              {projectPages.map((page, pageIndex) => (
                <div
                  key={pageIndex}
                  className="grid w-full shrink-0 grid-cols-2 gap-4 md:grid-cols-4"
                >
                  {page.map((item, index) => (
              <div
                key={index}
                className="group relative h-[333px] cursor-pointer overflow-hidden rounded-[4px] shadow-sm transition-shadow duration-500 hover:shadow-2xl"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-full w-full object-cover grayscale-[35%] transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0"
                />

                {/* Navy wash, deepest at the bottom */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#010D14] via-[#010D14]/45 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-95" />

                {/* Gold frame that draws itself in on hover */}
                <span className="pointer-events-none absolute left-3 top-3 h-0 w-[3px] bg-[#FFB703] transition-all duration-500 group-hover:h-[calc(100%-24px)]" />
                <span className="pointer-events-none absolute left-3 top-3 h-[3px] w-0 bg-[#FFB703] transition-all delay-200 duration-500 group-hover:w-[calc(100%-24px)]" />

                {/* Title sits low; subtitle + arrow reveal on hover */}
                <div className="absolute inset-x-0 bottom-0 p-6 text-left">
                  <h4
                    className="font-bold text-white transition-transform duration-500 group-hover:-translate-y-1"
                    style={{ fontFamily: '"Playfair Display", serif', fontSize: "21px", lineHeight: 1.25 }}
                  >
                    {item.title}
                  </h4>

                  <div className="grid grid-rows-[0fr] transition-all duration-500 group-hover:grid-rows-[1fr]">
                    <div className="overflow-hidden">
                      <p className="pt-2 text-[13px] leading-snug text-white/80">
                        {item.subtitle}
                      </p>

                      <span className="mt-4 inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-wider text-[#FFB703]">
                        View Project
                        <ChevronRight strokeWidth={3} style={{ width: "0.9rem", height: "0.9rem" }} />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* The two yellow lines double as previous / next */}
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() =>
                setProjectPage((p) => (p - 1 + projectPages.length) % projectPages.length)
              }
              aria-label="Previous projects"
              className="transition-opacity duration-300 hover:opacity-70"
              style={{ padding: "10px 6px" }}
            >
              <span
                style={{
                  display: "block",
                  height: "8px",
                  width: "40px",
                  backgroundColor: "#FFB703",
                  borderRadius: "999px",
                }}
              />
            </button>

            <button
              type="button"
              onClick={() => setProjectPage((p) => (p + 1) % projectPages.length)}
              aria-label="Next projects"
              className="transition-opacity duration-300 hover:opacity-70"
              style={{ padding: "10px 6px" }}
            >
              <span
                style={{
                  display: "block",
                  height: "8px",
                  width: "14px",
                  backgroundColor: "#FFB703",
                  borderRadius: "999px",
                }}
              />
            </button>
          </div>
        </div>
      </section>

      {/* Feature Projects Section */}
      <section
        className="w-full"
        style={{
          backgroundColor: "#F6F5F3",
          color: "#333333",
          fontFamily: "Roboto",
          fontSize: "16px",
          padding: "80px 0px 100px 0px",
        }}
      >
        <div className="mx-auto max-w-7xl px-6">
          {/* Heading */}
          <div className="text-center">
            <div className="mb-4 flex items-center justify-center gap-3">
              <span style={{ width: "40px", height: "2px", backgroundColor: "#FFB703" }} />
              <span
                className="uppercase"
                style={{
                  color: "#FFB703",
                  fontFamily: "Roboto",
                  fontSize: "14px",
                  fontWeight: 700,
                  letterSpacing: "2px",
                }}
              >
                On Site
              </span>
              <span style={{ width: "40px", height: "2px", backgroundColor: "#FFB703" }} />
            </div>

            <h2
              className="font-bold"
              style={{
                color: "#16224A",
                fontFamily: '"Playfair Display", serif',
                fontSize: "clamp(26px, 6vw, 42px)",
                lineHeight: 1.2,
              }}
            >
              Feature Projects
            </h2>

            <p
              className="mx-auto mt-4 max-w-xl"
              style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "16px", lineHeight: "26px" }}
            >
              A closer look at the work as it happens on the ground.
            </p>
          </div>

          {/* Videos */}
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {featureVideos.map((url, index) => (
              <div
                key={index}
                className="group relative rounded-xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Gold frame drawn behind the video */}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-3 -left-3 h-[60%] w-[45%] rounded-bl-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ border: "4px solid #FFB703", borderTop: "none", borderRight: "none" }}
                />

                <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black shadow-lg ring-1 ring-black/5 transition-shadow duration-500 group-hover:shadow-2xl">
                  <iframe
                    src={url}
                    title={`Feature project ${index + 1}`}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section
        className="relative w-full overflow-hidden"
        style={{
          background:
            "radial-gradient(circle at 15% 15%, #24356B 0%, transparent 45%), radial-gradient(circle at 85% 85%, #1F2E60 0%, transparent 45%), linear-gradient(160deg, #1B2A57 0%, #16224A 55%, #101a3b 100%)",
          color: "#333333",
          fontFamily: "Roboto",
          fontSize: "16px",
          padding: "100px 0px",
        }}
      >
        {/* Faint blueprint grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(#FFFFFF 1px, transparent 1px), linear-gradient(90deg, #FFFFFF 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        {/* Soft gold glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/4 h-[380px] w-[380px] rounded-full opacity-[0.10]"
          style={{ background: "radial-gradient(circle, #FFB703 0%, transparent 70%)" }}
        />

        <div className="relative mx-auto max-w-7xl px-6">
          {/* Heading */}
          <div className="mb-14 text-center">
            <div className="mb-4 flex items-center justify-center gap-3">
              <span style={{ width: "40px", height: "2px", backgroundColor: "#FFB703" }} />
              <span
                className="uppercase"
                style={{
                  color: "#FFB703",
                  fontFamily: "Roboto",
                  fontSize: "14px",
                  fontWeight: 700,
                  letterSpacing: "2px",
                }}
              >
                What We Do
              </span>
              <span style={{ width: "40px", height: "2px", backgroundColor: "#FFB703" }} />
            </div>

            <h2
              className="font-bold text-white"
              style={{
                fontFamily: '"Playfair Display", serif',
                fontSize: "clamp(26px, 6vw, 42px)",
                lineHeight: 1.2,
              }}
            >
              Building across every scale
            </h2>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {whatWeDo.map((item) => (
              <div
                key={item.title}
                className="group overflow-hidden rounded-xl shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
                style={{
                  backgroundColor: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  backdropFilter: "blur(8px)",
                }}
              >
                {/* Image */}
                <div className="relative h-[235px] overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                  />

                  {/* Navy wash deepens on hover */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#010D14]/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  {/* Light sweep that crosses the photo once on hover */}
                  <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-20deg] bg-white/25 transition-all duration-[900ms] ease-out group-hover:left-[150%]" />
                </div>

                {/* Body */}
                <div
                  className="relative flex items-center justify-between overflow-hidden"
                  style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px", padding: "20px 30px" }}
                >
                  {/* Gold underline grows across the body */}
                  <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#FFB703] transition-all duration-500 group-hover:w-full" />

                  <h3
                    className="font-bold text-white transition-colors duration-300 group-hover:text-[#FFB703]"
                    style={{ fontFamily: "Roboto, sans-serif", fontSize: "19px" }}
                  >
                    {item.title}
                  </h3>

                  <Link
                    to="/contact"
                    className="grid h-[44px] w-[44px] flex-shrink-0 place-items-center rounded-full text-[#16224A] shadow-md transition-all duration-300 group-hover:scale-110 group-hover:bg-white"
                    style={{ backgroundColor: "#FFB703" }}
                    aria-label={item.title}
                  >
                    <i className="fi fi-rr-arrow-small-right text-[18px] leading-none transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Clients Section */}
      <section
        className="w-full"
        style={{
          backgroundColor: "#EFF3FA",
          color: "#333333",
          fontFamily: "Roboto",
          fontSize: "16px",
          padding: "30px 0px 0px 0px",
        }}
      >
        <div className="mx-auto max-w-7xl px-6">
          {/* Heading */}
          <div className="pt-[50px] text-center">
            <div className="mb-4 flex items-center justify-center gap-3">
              <span style={{ width: "40px", height: "2px", backgroundColor: "#FFB703" }} />
              <span
                className="uppercase"
                style={{
                  color: "#FFB703",
                  fontFamily: "Roboto",
                  fontSize: "14px",
                  fontWeight: 700,
                  letterSpacing: "2px",
                }}
              >
                Trusted By
              </span>
              <span style={{ width: "40px", height: "2px", backgroundColor: "#FFB703" }} />
            </div>

            <h2
              className="font-bold"
              style={{
                color: "#16224A",
                fontFamily: '"Playfair Display", serif',
                fontSize: "clamp(26px, 6vw, 42px)",
                lineHeight: 1.2,
              }}
            >
              Our Clients
            </h2>

            <p
              className="mx-auto mt-4 max-w-xl"
              style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "16px", lineHeight: "26px" }}
            >
              Government bodies and public sector organisations we have delivered for.
            </p>
          </div>

          {/* Clients Slider */}
          <div
            className="overflow-hidden"
            style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px", padding: "66px 0px" }}
            onMouseEnter={() => (clientPaused.current = true)}
            onMouseLeave={() => (clientPaused.current = false)}
          >
            <div
              className="flex transition-transform duration-[1100ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
              style={{ transform: `translateX(-${activeClient * (100 / 6)}%)` }}
            >
              {clients.concat(clients).map((client, index) => (
                <div
                  key={index}
                  className="group shrink-0 basis-1/2 px-3 text-center sm:basis-1/3 lg:basis-1/6"
                >
                  <div
                    className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-xl group-hover:ring-[#FFB703]"
                  >
                    <div className="relative h-[110px] w-full overflow-hidden">
                      {/* front image (slides down out on hover) */}
                      <img
                        src={client.logo}
                        alt={client.title}
                        className="absolute inset-0 h-full w-full object-contain grayscale transition-all duration-500 ease-in-out group-hover:translate-y-full"
                      />
                      {/* back image (slides in from top on hover) */}
                      <img
                        src={client.logo}
                        alt={client.title}
                        className="absolute inset-0 h-full w-full -translate-y-full object-contain transition-transform duration-500 ease-in-out group-hover:translate-y-0"
                      />
                    </div>
                  </div>

                  <h6
                    className="font-bold transition-colors duration-300 group-hover:text-[#FFB703]"
                    style={{
                      color: "#16224A",
                      fontFamily: '"Playfair Display", serif',
                      fontSize: "17px",
                      margin: "16px 0px 26px 0px",
                    }}
                  >
                    {client.title}
                  </h6>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="relative w-full overflow-hidden bg-cover bg-center bg-fixed bg-no-repeat"
        style={{
          // backgroundImage: "url('https://www.jhapcompany.com/assets/images/bg/cta-bg.jpg')",
          backgroundImage: "url('/images/home/bgimg.jpg')",
          color: "#333333",
          fontFamily: "Roboto",
          fontSize: "16px",
          padding: "110px 0px",
        }}
      >
        {/* Navy wash keeps the text readable */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(110deg, #16224AF7 0%, #1B2A57E6 45%, #16224ABF 100%)",
          }}
        ></div>

        {/* Faint blueprint grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(#FFFFFF 1px, transparent 1px), linear-gradient(90deg, #FFFFFF 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        {/* Gold glow behind the button */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-1/2 h-[360px] w-[360px] -translate-y-1/2 rounded-full opacity-[0.14]"
          style={{ background: "radial-gradient(circle, #FFB703 0%, transparent 70%)" }}
        />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
            <div>
              {/* LET'S TALK */}
              <div className="mb-4 flex items-center gap-4">
                <span className="h-[2px] w-12 bg-[#FFB703]"></span>
                <span
                  className="uppercase"
                  style={{
                    color: "#FFB703",
                    fontFamily: "Roboto",
                    fontSize: "14px",
                    fontWeight: 700,
                    letterSpacing: "2px",
                  }}
                >
                  Let&rsquo;s Build
                </span>
              </div>

              {/* Heading */}
              <h2
                className="font-bold"
                style={{
                  color: "#FFFFFF",
                  fontFamily: '"Playfair Display", serif',
                  fontSize: "clamp(26px, 6vw, 42px)",
                  lineHeight: 1.2,
                }}
              >
                Have a project in mind? Let&rsquo;s build it together.
              </h2>

              <p
                className="mt-4 max-w-xl"
                style={{ color: "#C9D2E4", fontFamily: "Roboto", fontSize: "16px", lineHeight: "26px" }}
              >
                From modern residences to roads, bridges and solar works &mdash; tell us
                what you are planning and our team will take it from there.
              </p>
            </div>

            {/* Button */}
            <Button as="link" to="/contact" size="lg" className="whitespace-nowrap">
              Connect Us
              <ChevronRight strokeWidth={3} style={{ width: "1rem", height: "1rem" }} />
            </Button>
          </div>
        </div>
      </section>

      {/* <section
        className="h-[1600px] w-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${constructionBg})` }}
        aria-label="Construction background"
      >
        <div className="mx-auto max-w-7xl px-5 pt-[150px] pb-[115px] sm:px-8 lg:px-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <h2 className="max-w-4xl text-[25px] font-black leading-tight text-white sm:text-5xl lg:text-6xl">
              Our working process - how we work for our customers
            </h2>
            <Link
              to="/contact"
              className="inline-flex h-16 w-fit items-center justify-center bg-amber-400 px-10 text-base font-bold uppercase text-black transition hover:bg-amber-300 md:mt-2"
            >
              Get In Touch
            </Link>
          </div>

          <div className="mt-16 grid gap-14 sm:grid-cols-2 lg:grid-cols-4">
            {processItems.map((item) => (
              <div key={item.number} className="mx-auto max-w-sm text-center">
                <div className="relative mx-auto h-[120px] w-[120px] rounded-full bg-white">
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="absolute left-1/2 top-1/2 h-[34px] w-[34px] -translate-x-1/2 -translate-y-1/2 object-contain"
                  />
                  <span className="absolute -bottom-2 left-0 grid h-[50px] w-[50px] place-items-center rounded-full bg-amber-400 text-[18px] font-bold leading-[50px] text-white">
                    {item.number}
                  </span>
                </div>

                <div className="mt-9 px-3 text-center">
                  <h3 className="mb-[10px] text-[18px] font-bold leading-[28px] text-white">
                    {item.title}
                  </h3>
                  <p className="text-[16px] leading-7 text-white">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

     
      <Footer />
    </div>
  );
}


