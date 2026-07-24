import { Link } from "react-router-dom";

// Shared frame for the login / register / password screens so they carry the
// same navy-and-gold identity as the rest of the site.
export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div
      className="relative flex min-h-screen items-center justify-center overflow-hidden p-4"
      style={{ background: "linear-gradient(115deg, #1B2A57 0%, #16224A 55%, #101A3A 100%)" }}
    >
      {/* Faint photo texture */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-[0.14]"
        style={{
          backgroundImage:
            "url('https://www.jhapcompany.com/assets/images/breadcrumbs/inr-3.jpg')",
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

      <div className="relative w-full max-w-md">
        {/* The logo artwork is white, so it sits on the navy field above the
            card rather than inside it, where it would disappear. */}
        <Link to="/home" className="mb-8 block">
          <img
            src="/logo/logo-header.png"
            alt="Jha Builders & Suppliers"
            className="mx-auto h-[92px] w-auto object-contain"
          />
        </Link>

        <div
          className="rounded-2xl bg-white"
          style={{ padding: "38px 34px", boxShadow: "0 20px 45px rgba(5,10,25,0.35)" }}
        >
        <h1
          className="text-center font-bold"
          style={{
            color: "#010D14",
            fontFamily: '"Playfair Display", serif',
            fontSize: "28px",
            lineHeight: "1.2",
          }}
        >
          {title}
        </h1>

        <span
          className="mx-auto my-4 block"
          style={{ width: "52px", height: "4px", backgroundColor: "#FFB703" }}
        />

        {subtitle && (
          <p
            className="text-center"
            style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "15px", marginBottom: "26px" }}
          >
            {subtitle}
          </p>
        )}

        {children}

        {footer && (
          <div
            className="text-center"
            style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "14px", marginTop: "24px" }}
          >
            {footer}
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
