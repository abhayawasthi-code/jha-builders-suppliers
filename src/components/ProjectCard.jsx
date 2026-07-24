/**
 * A project tile.
 *
 * Resting state — the photo with the category and title on a bottom scrim, so a
 * visitor can tell what each project is without interacting (previously the
 * title only lived in the alt attribute).
 *
 * Hover — a full-card overlay fades in carrying the description. Tapping does
 * the same, since touch screens have no hover.
 */
export default function ProjectCard({ project, open, onToggle }) {
  return (
    <article
      onClick={onToggle}
      className={`group relative cursor-pointer overflow-hidden rounded-lg bg-[#0b1420] shadow-sm ring-1 ring-black/5 transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-xl motion-reduce:transform-none motion-reduce:transition-none ${
        open ? "-translate-y-2 shadow-xl" : ""
      }`}
    >
      <img
        src={project.img}
        alt={project.title}
        loading="lazy"
        className={`aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08] motion-reduce:transform-none ${
          open ? "scale-[1.08]" : ""
        }`}
      />

      {/* Resting scrim — keeps the title readable over any photo */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 group-hover:opacity-0 ${
          open ? "opacity-0" : "opacity-100"
        }`}
        style={{
          background:
            "linear-gradient(to top, #0b1420 0%, rgba(11,20,32,0.66) 30%, rgba(11,20,32,0) 62%)",
        }}
      />

      {/* Resting label */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 transition-opacity duration-500 group-hover:opacity-0 ${
          open ? "opacity-0" : "opacity-100"
        }`}
        style={{ padding: "22px 22px 24px" }}
      >
        <span
          className="block font-bold uppercase"
          style={{ color: "#FFB703", fontFamily: "Roboto", fontSize: "12px", letterSpacing: "1.6px" }}
        >
          {project.category}
        </span>
        <h3
          className="font-bold"
          style={{
            color: "#FFFFFF",
            fontFamily: "Roboto, sans-serif",
            fontSize: "19px",
            lineHeight: "1.35",
            paddingTop: "6px",
          }}
        >
          {project.title}
        </h3>
      </div>

      {/* Hover overlay — covers the card and carries the description */}
      <div
        className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center transition-opacity duration-400 ease-out group-hover:opacity-100 ${
          open ? "opacity-100" : "opacity-0"
        }`}
        style={{ backgroundColor: "rgba(11,20,32,0.90)", padding: "26px 24px" }}
      >
        <span
          className="block font-bold uppercase"
          style={{ color: "#FFB703", fontFamily: "Roboto", fontSize: "12px", letterSpacing: "1.6px" }}
        >
          {project.category}
        </span>

        <h3
          className="font-bold"
          style={{
            color: "#FFFFFF",
            fontFamily: "Roboto, sans-serif",
            fontSize: "20px",
            lineHeight: "1.35",
            padding: "8px 0 0 0",
          }}
        >
          {project.title}
        </h3>

        <span
          className="my-4 block"
          style={{ width: "42px", height: "3px", backgroundColor: "#FFB703" }}
        />

        <p
          style={{
            color: "rgba(255,255,255,0.86)",
            fontFamily: "Roboto",
            fontSize: "14.5px",
            lineHeight: "24px",
          }}
        >
          {project.desc}
        </p>
      </div>

      {/* Gold rule drawing across the foot of the card */}
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transform-none ${
          open ? "scale-x-100" : "scale-x-0"
        }`}
        style={{ height: "4px", backgroundColor: "#FFB703" }}
      />
    </article>
  );
}
