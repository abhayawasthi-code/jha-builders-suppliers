import Navbar from "./Navbar";
import Footer from "./Footer";
import PageHero from "./PageHero";

/**
 * Shared layout for the legal documents. A sticky contents rail on the left,
 * the document itself on the right, capped at a comfortable reading measure.
 *
 * sections — [{ id, heading, body: [ ...paragraphs or { list: [] } ] }]
 */
export default function LegalPage({ eyebrow, title, accent, crumb, intro, updated, sections }) {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <PageHero
        eyebrow={eyebrow}
        title={title}
        accent={accent}
        crumb={crumb}
        subtitle={intro}
        wedgeColor="#F6F7F9"
      />

      <section className="w-full" style={{ backgroundColor: "#F6F7F9" }}>
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-[70px] sm:px-8 lg:grid-cols-[260px_1fr] lg:gap-14 lg:px-10 lg:py-[100px]">
          {/* Contents rail */}
          <aside className="lg:sticky lg:top-[130px] lg:self-start">
            <div
              className="rounded-xl bg-white"
              style={{ padding: "24px 22px", boxShadow: "0 1px 3px rgba(16,24,40,0.08)" }}
            >
              <h2
                className="font-bold uppercase"
                style={{ color: "#5A6472", fontFamily: "Roboto", fontSize: "12px", letterSpacing: "1.6px" }}
              >
                On this page
              </h2>
              <span
                className="mt-3 mb-4 block"
                style={{ width: "32px", height: "3px", backgroundColor: "#FFB703" }}
              />

              <nav>
                <ol className="flex flex-col gap-1">
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="flex gap-3 rounded-md transition-colors hover:bg-[#F1F3F8] hover:text-[#16224A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16224A]"
                        style={{
                          color: "#5A6472",
                          fontFamily: "Roboto",
                          fontSize: "14px",
                          lineHeight: "1.45",
                          padding: "8px 10px",
                        }}
                      >
                        <span style={{ color: "#FFB703", fontWeight: 700, minWidth: "20px" }}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </aside>

          {/* Document */}
          <article
            className="rounded-xl bg-white"
            style={{ padding: "34px 28px 40px", boxShadow: "0 1px 3px rgba(16,24,40,0.08)" }}
          >
            <p
              className="mb-8 inline-block rounded-full"
              style={{
                backgroundColor: "#F1F3F8",
                color: "#5A6472",
                fontFamily: "Roboto",
                fontSize: "13px",
                padding: "8px 16px",
              }}
            >
              Last updated: {updated}
            </p>

            <div className="max-w-[68ch]">
              {sections.map((s, i) => (
                <section key={s.id} id={s.id} style={{ scrollMarginTop: "140px", marginBottom: "42px" }}>
                  <div className="flex items-baseline gap-3">
                    <span
                      className="font-bold"
                      style={{ color: "#FFB703", fontFamily: "Roboto", fontSize: "15px" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2
                      className="font-bold"
                      style={{
                        color: "#010D14",
                        fontFamily: '"Playfair Display", serif',
                        fontSize: "clamp(21px, 3vw, 26px)",
                        lineHeight: "1.3",
                      }}
                    >
                      {s.heading}
                    </h2>
                  </div>

                  <span
                    className="mb-5 mt-4 block"
                    style={{ width: "42px", height: "3px", backgroundColor: "#E4E7EE" }}
                  />

                  {s.body.map((block, bi) =>
                    typeof block === "string" ? (
                      <p
                        key={bi}
                        style={{
                          color: "#41485A",
                          fontFamily: "Roboto",
                          fontSize: "16px",
                          lineHeight: "29px",
                          marginBottom: "16px",
                        }}
                      >
                        {block}
                      </p>
                    ) : (
                      <ul key={bi} className="mb-4 flex flex-col gap-3">
                        {block.list.map((item) => (
                          <li key={item} className="flex gap-3">
                            <span
                              className="mt-[10px] inline-block shrink-0 rounded-full"
                              style={{ width: "6px", height: "6px", backgroundColor: "#FFB703" }}
                            />
                            <span
                              style={{
                                color: "#41485A",
                                fontFamily: "Roboto",
                                fontSize: "16px",
                                lineHeight: "28px",
                              }}
                            >
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )
                  )}
                </section>
              ))}
            </div>
          </article>
        </div>
      </section>

      <Footer />
    </div>
  );
}
