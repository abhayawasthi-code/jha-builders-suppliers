import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

// Full-screen loader shown on first paint and on every route change,
// plus a scroll-to-top so pages never open half way down.
export default function PageLoader() {
  const { pathname } = useLocation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, [pathname]);

  // Keep the page still while the loader covers it
  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  return (
    <div
      className={`fixed inset-0 z-[999] grid place-items-center transition-opacity duration-500 ${
        loading ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
      /* Navy field — the logo artwork is white, so it needs a dark surface. */
      style={{ background: "linear-gradient(115deg, #1B2A57 0%, #16224A 55%, #101A3A 100%)" }}
    >
      <div className="relative grid h-[200px] w-[200px] place-items-center">
        {/* Track */}
        <span className="absolute inset-0 rounded-full border-[3px] border-white/12" />

        {/* Spinning gold arc */}
        <span
          className="absolute inset-0 animate-spin rounded-full border-[3px] border-transparent"
          style={{ borderTopColor: "#FFB703", borderRightColor: "#FFB703", animationDuration: "1s" }}
        />

        <img
          src="/logo/logo-loader.png"
          alt="Jha Builders & Suppliers"
          className="w-[142px] object-contain"
        />
      </div>
    </div>
  );
}

