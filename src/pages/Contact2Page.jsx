import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../api";
import PageHero from "../components/PageHero";
import Button from "../components/Button";

const contactBoxes = [
  {
    icon: "https://www.jhapcompany.com/assets/images/contact/style1/icons/1.png",
    title: "Construction Office",
    lines: [
      "Pelican Residency, Pubali Garden, Ramchandrapur, Kolkata 700103, West Bengal",
    ],
  },
  {
    icon: "https://www.jhapcompany.com/assets/images/contact/style1/icons/1.png",
    title: "Registered Office",
    lines: [
      "Ganesh Jha Market Complex, Kushmandi, Dakshin Dinajpur 733132, West Bengal",
    ],
  },
  {
    icon: "https://www.jhapcompany.com/assets/images/contact/style1/icons/2.png",
    title: "Email us",
    lines: ["jhabuilders.team@gmail.com", "roshanjha161665@gmail.com"],
    href: "mailto:jhabuilders.team@gmail.com",
  },
  {
    icon: "https://www.jhapcompany.com/assets/images/contact/style1/icons/3.png",
    title: "Call us",
    lines: ["+91-9547482059", "+91-7602673877"],
    href: "tel:+919547482059",
  },
];

export default function Contact2Page() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    note: "",
  });
  const [status, setStatus] = useState({ type: "", msg: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", msg: "" });
    setLoading(true);
    try {
      await api.post("/contact", form);
      setStatus({ type: "success", msg: "Message sent successfully!" });
      setForm({ name: "", email: "", phone: "", subject: "", note: "" });
    } catch (err) {
      setStatus({
        type: "error",
        msg: err.response?.data?.message || "Something went wrong",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <PageHero
        eyebrow="Get in touch"
        title="Contact"
        accent="Us"
        crumb="Contact 2"
        subtitle="Reach either office directly, or send us a message and we will respond shortly."
      />

      {/* Contact Info Cards */}
      <section
        className="w-full bg-white"
        style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}
      >
        <div className="mx-auto max-w-7xl px-6 py-[70px] sm:px-8 lg:px-3 lg:pt-[150px] lg:pb-[120px]">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {contactBoxes.map((box) => (
              <div
                key={box.title}
                className="flex gap-6 shadow-sm"
                style={{ backgroundColor: "#FFFFFF", color: "#333333", fontFamily: "Roboto", fontSize: "16px", padding: "30px" }}
              >
                <img src={box.icon} alt={box.title} className="h-[50px] w-[50px] shrink-0 object-contain" />
                <div>
                  <h3
                    className="font-bold"
                    style={{ color: "#010D14", fontFamily: "Roboto, sans-serif", fontSize: "20px", marginBottom: "8px" }}
                  >
                    {box.title}
                  </h3>
                  {box.lines.map((line) =>
                    box.href ? (
                      <a
                        key={line}
                        href={box.href}
                        className="block transition-colors hover:text-[#FFB703]"
                        style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px", lineHeight: "26px" }}
                      >
                        {line}
                      </a>
                    ) : (
                      <p key={line} style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px", lineHeight: "26px" }}>
                        {line}
                      </p>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Let us help / Form Section */}
      <section className="w-full bg-white" style={{ color: "#333333", fontFamily: "Roboto", fontSize: "16px" }}>
        <div className="mx-auto max-w-7xl px-6 pb-[70px] sm:px-8 lg:px-3 lg:pb-[120px]">
          {/* Heading */}
          <div
            className="text-center"
            style={{ margin: "0px 0px 50px 0px", paddingTop: "40px" }}
          >
            <span
              className="mx-auto mb-6 block"
              style={{ width: "65px", height: "5px", backgroundColor: "#FFB703" }}
            ></span>
            <h2
              className="font-bold"
              style={{
                color: "#010D14",
                fontFamily: '"Playfair Display", serif',
                fontSize: "clamp(28px, 5vw, 42px)",
                lineHeight: 1.2,
              }}
            >
              Let us help your business to move{" "}
              <span style={{ color: "#FFB703" }}>forward.</span>
            </h2>
          </div>

          {status.msg && (
            <div
              className={`mx-auto mb-8 max-w-2xl rounded-lg px-3 py-2 text-center text-sm ${
                status.type === "success"
                  ? "bg-green-50 text-green-600"
                  : "bg-red-50 text-red-600"
              }`}
            >
              {status.msg}
            </div>
          )}

          {/* Row: image + form */}
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left image */}
            <div className="w-full">
              <img
                src="https://www.jhapcompany.com/assets/images/contact/office.jpg"
                alt="JHA Office"
                className="h-auto w-full object-cover"
              />
            </div>

            {/* Right form */}
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-[30px] sm:grid-cols-2">
                <input
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Name"
                  className="w-full outline-none"
                  style={{ backgroundColor: "#f3f3f3", padding: "15px 17px" }}
                />
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="E-Mail"
                  className="w-full outline-none"
                  style={{ backgroundColor: "#f3f3f3", padding: "15px 17px" }}
                />
                <input
                  name="phone"
                  type="text"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  className="w-full outline-none"
                  style={{ backgroundColor: "#f3f3f3", padding: "15px 17px" }}
                />
                <input
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Your Subject"
                  className="w-full outline-none"
                  style={{ backgroundColor: "#f3f3f3", padding: "15px 17px" }}
                />
              </div>

              <textarea
                name="note"
                value={form.note}
                onChange={handleChange}
                required
                placeholder="Your Message Here"
                className="mt-[30px] w-full resize-none outline-none"
                style={{ backgroundColor: "#f3f3f3", padding: "15px 17px", height: "120px" }}
              />

              <Button type="submit" size="lg" disabled={loading} className="mt-8">
                {loading ? "Sending…" : "Submit Now"}
              </Button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
