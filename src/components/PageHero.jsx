import { Link } from "react-router-dom";

/**
 * The shared page header. Left-aligned type on a navy field, a gold eyebrow rule,
 * a minimal breadcrumb and an angled wedge into the section below.
 *
 * eyebrow    — small label above the title (e.g. "What we do")
 * title      — the heading; wrap the emphasised part in `accent` instead of here
 * accent     — optional tail of the title, rendered in gold on its own line
 * subtitle   — optional supporting line
 * crumb      — breadcrumb label for the current page (defaults to `title`)
 * image      — background photo, kept faint behind the gradient
 * wedgeColor — colour of the angled wedge, match the next section's background
 * parentTo / parentLabel — the breadcrumb's first link (defaults to Home)
 */
export default function PageHero({
  eyebrow,
  title,
  accent,
  subtitle,
  crumb,
  image = "https://www.jhapcompany.com/assets/images/breadcrumbs/inr-3.jpg",
  wedgeColor = "#FFFFFF",
  parentTo = "/home",
  parentLabel = "Home",
}) {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ background: "linear-gradient(115deg, #1B2A57 0%, #16224A 55%, #101A3A 100%)" }}
    >
      {/* Faint photo texture */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-[0.18]"
        style={{ backgroundImage: `url('${image}')` }}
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

      <div className="relative mx-auto max-w-7xl px-6 pb-[110px] pt-[80px] sm:px-8 lg:px-10 lg:pb-[130px] lg:pt-[100px]">
        {eyebrow && (
          <div className="flex items-center gap-4">
            <span className="block h-[3px] w-[46px] shrink-0" style={{ backgroundColor: "#FFB703" }} />
            <span
              className="font-bold uppercase"
              style={{ color: "#FFB703", fontFamily: "Roboto", fontSize: "14px", letterSpacing: "3px" }}
            >
              {eyebrow}
            </span>
          </div>
        )}

        <h1
          className="font-bold"
          style={{
            color: "#FFFFFF",
            fontFamily: '"Playfair Display", serif',
            fontSize: "clamp(36px, 6.4vw, 62px)",
            lineHeight: "1.1",
            margin: eyebrow ? "22px 0px 0px 0px" : "0px",
          }}
        >
          {title}
          {accent && (
            <>
              <br />
              <span style={{ color: "#FFB703" }}>{accent}</span>
            </>
          )}
        </h1>

        {subtitle && (
          <p
            className="max-w-2xl"
            style={{
              color: "rgba(255,255,255,0.72)",
              fontFamily: "Roboto",
              fontSize: "17px",
              lineHeight: "1.85",
              margin: "24px 0px 0px 0px",
            }}
          >
            {subtitle}
          </p>
        )}

        <nav
          className="flex items-center gap-3"
          style={{ margin: "36px 0px 0px 0px", fontFamily: "Roboto", fontSize: "14px" }}
        >
          <Link
            to={parentTo}
            className="transition-colors hover:text-[#FFB703]"
            style={{ color: "rgba(255,255,255,0.65)" }}
          >
            {parentLabel}
          </Link>
          <span
            className="inline-block rounded-full"
            style={{ width: "6px", height: "6px", backgroundColor: "#FFB703" }}
          />
          <span style={{ color: "#FFFFFF" }}>{crumb || title}</span>
        </nav>
      </div>

      {/* Angled wedge into the next section */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[60px] lg:h-[80px]"
        style={{ backgroundColor: wedgeColor, clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }}
      />
    </section>
  );
}
