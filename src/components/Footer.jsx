import { Link } from "react-router-dom";
import BottomNav from "./BottomNav";

export default function Footer() {
  return (
    <>
    <footer
      /* On mobile the bottom bar replaces the footer, so only the bar renders */
      className="relative hidden w-full bg-cover bg-center bg-no-repeat text-white lg:block"
      style={{
        backgroundImage:
          "url('https://www.jhapcompany.com/assets/images/bg/footer-bg.jpg')",
      }}
    >
      {/* Navy overlay - matches the logo blue */}
      <div className="absolute inset-0" style={{ backgroundColor: "#1B2A57" }}></div>
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, #1B2A57F2 0%, #16224AF7 100%)" }}
      ></div>

      <div
        className="relative mx-auto grid max-w-7xl gap-8 px-6 pt-[50px] pb-[40px] sm:px-8 md:grid-cols-3 lg:px-10"
        style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}
      >
        <div>
          <h2
            className="font-bold"
            style={{ color: "#FFFFFF", fontFamily: "Roboto", fontSize: "23px", margin: "0px 0px 16px 0px" }}
          >
            JHA BUILDERS & SUPPLIERS
          </h2>
          <p
            className="max-w-sm leading-7"
            style={{ color: "#FFFFFF", fontFamily: "Roboto", fontSize: "16px", padding: "0px 0px 18px 0px" }}
          >
            We provide end-to-end infrastructure implementation solutions that
            include engineering, procurement and construction services on a
            fixed-sum turnkey basis as well as on an item rate basis.
          </p>

          {/* Legal links */}
          <nav className="flex flex-wrap items-center gap-3">
            <Link
              to="/privacy-policy"
              className="transition-colors hover:text-[#FFB703]"
              style={{ color: "#C9D2E4", fontFamily: "Roboto", fontSize: "15px" }}
            >
              Privacy Policy
            </Link>
            <span style={{ color: "#4A5474" }}>|</span>
            <Link
              to="/terms"
              className="transition-colors hover:text-[#FFB703]"
              style={{ color: "#C9D2E4", fontFamily: "Roboto", fontSize: "15px" }}
            >
              Terms of Use
            </Link>
          </nav>
        </div>

        <div>
          <h3
            className="font-bold uppercase"
            style={{ color: "#FFFFFF", fontFamily: "Roboto", fontSize: "18px", margin: "0px 0px 22px 0px" }}
          >
            Construction Office
          </h3>
          <div style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>
            <div className="relative" style={{ padding: "0px 0px 18px 36px" }}>
              <i className="fi fi-rr-map-marker-home absolute left-0 top-0 text-[24px] leading-none text-[#FFB703]" />
              <span style={{ color: "#FFFFFF" }}>
                Pelican Residency, Pubali Garden, Ramchandrapur,
                Kolkata 700103, West Bengal
              </span>
            </div>
            <div className="relative" style={{ padding: "0px 0px 18px 36px" }}>
              <i className="fi fi-rr-phone-call absolute left-0 top-0 text-[24px] leading-none text-[#FFB703]" />
              <a href="tel:+919547482059" className="inline-block transition-all duration-300 hover:translate-x-2 hover:text-amber-400" style={{ color: "#FFFFFF" }}>
                +91-9547482059
              </a>
            </div>
            <div className="relative" style={{ padding: "0px 0px 18px 36px" }}>
              <i className="fi fi-rr-envelope-plus absolute left-0 top-0 text-[24px] leading-none text-[#FFB703]" />
              <a href="mailto:jhabuilders.team@gmail.com" className="inline-block break-all transition-all duration-300 hover:translate-x-2 hover:text-amber-400" style={{ color: "#FFFFFF" }}>
                jhabuilders.team@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div>
          <h3
            className="font-bold uppercase"
            style={{ color: "#FFFFFF", fontFamily: "Roboto", fontSize: "18px", margin: "0px 0px 22px 0px" }}
          >
            Registered Office
          </h3>
          <div style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>
            <div className="relative" style={{ padding: "0px 0px 18px 36px" }}>
              <i className="fi fi-rr-map-marker-home absolute left-0 top-0 text-[24px] leading-none text-[#FFB703]" />
              <span style={{ color: "#FFFFFF" }}>
                Ganesh Jha Market Complex, Kushmandi,
                Dakshin Dinajpur 733132, West Bengal
              </span>
            </div>
            <div className="relative" style={{ padding: "0px 0px 18px 36px" }}>
              <i className="fi fi-rr-phone-call absolute left-0 top-0 text-[24px] leading-none text-[#FFB703]" />
              <a href="tel:+917602673877" className="inline-block transition-all duration-300 hover:translate-x-2 hover:text-amber-400" style={{ color: "#FFFFFF" }}>
                +91-7602673877
              </a>
            </div>
            <div className="relative" style={{ padding: "0px 0px 18px 36px" }}>
              <i className="fi fi-rr-envelope-plus absolute left-0 top-0 text-[24px] leading-none text-[#FFB703]" />
              <a href="mailto:roshanjha161665@gmail.com" className="inline-block break-all transition-all duration-300 hover:translate-x-2 hover:text-amber-400" style={{ color: "#FFFFFF" }}>
                roshanjha161665@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div
        className="relative"
        style={{
          color: "#333333",
          fontFamily: "Roboto",
          fontSize: "16px",
          backgroundColor: "#0F1836",
          padding: "20px 0px",
        }}
      >
        <div className="mx-auto max-w-7xl px-5 text-center sm:px-8 lg:px-10">
          <span style={{ color: "#FFFFFF", fontFamily: "Roboto", fontSize: "15px" }}>
            Copyright &copy; 2026, Jha Builders &amp; Suppliers Pvt. Ltd. All Rights Reserved.
            Powered by{" "}
            <a
              href="#"
              style={{ color: "#9AA3B8", fontFamily: "Roboto", fontSize: "15px" }}
            >
              Itarsia India Limited
            </a>
          </span>
        </div>
      </div>
    </footer>

    <BottomNav />
    </>
  );
}



