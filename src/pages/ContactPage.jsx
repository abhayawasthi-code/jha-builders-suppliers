import { useState } from "react";
import { MessageCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../api";
import PageHero from "../components/PageHero";
import Button from "../components/Button";

// Change this to your own WhatsApp number (country code + number, no + or spaces)
const WHATSAPP_NUMBER = "919547482059";

export default function ContactPage() {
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

  const openWhatsApp = () => {
    const text = encodeURIComponent(
      `Hi, I'm ${form.name || "there"}. ${form.note || ""}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <PageHero
        eyebrow="Get in touch"
        title="Contact"
        accent="Us"
        crumb="Contact Us"
        subtitle="Tell us about your project and our team will get back to you shortly."
        wedgeColor="#EFF0F4"
      />

      {/* Contact Form Section */}
      <section
        className="w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://www.jhapcompany.com/assets/images/bg/contact-bg.jpg')",
          color: "#333333",
          fontFamily: "Roboto",
          fontSize: "16px",
        }}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-[70px] sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-[120px]">

          {/* Left: Form */}
          <div>
          {/* LETS TALK */}
          <span
            className="flex items-center font-bold uppercase"
            style={{ color: "#010D14", fontFamily: "Roboto", fontSize: "16px", margin: "0px 0px 10px 0px" }}
          >
            <img
              src="https://www.jhapcompany.com/assets/images/shape-1.png"
              alt=""
              style={{ width: "15px", height: "15px", margin: "0px 7px 0px 0px" }}
            />
            Lets Talk
          </span>

          {/* Heading */}
          <h2
            className="font-bold"
            style={{
              color: "#010D14",
              fontFamily: '"Playfair Display", serif',
              fontSize: "clamp(28px, 5vw, 42px)",
              lineHeight: 1.2,
            }}
          >
            Have an upcoming project?
          </h2>

          {status.msg && (
            <div
              className={`mt-6 rounded-lg px-3 py-2 text-sm ${
                status.type === "success"
                  ? "bg-green-50 text-green-600"
                  : "bg-red-50 text-red-600"
              }`}
            >
              {status.msg}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-8">
            <div className="grid grid-cols-1 gap-[30px] sm:grid-cols-2">
              <input
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Name"
                className="w-full outline-none"
                style={{ backgroundColor: "#FFFFFF", padding: "15px 17px" }}
              />
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="E-Mail"
                className="w-full outline-none"
                style={{ backgroundColor: "#FFFFFF", padding: "15px 17px" }}
              />
              <input
                name="phone"
                type="text"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="w-full outline-none"
                style={{ backgroundColor: "#FFFFFF", padding: "15px 17px" }}
              />
              <input
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="Subject"
                className="w-full outline-none"
                style={{ backgroundColor: "#FFFFFF", padding: "15px 17px" }}
              />
            </div>

            <textarea
              name="note"
              value={form.note}
              onChange={handleChange}
              required
              placeholder="Your Message Here"
              className="mt-[30px] w-full resize-none outline-none"
              style={{ backgroundColor: "#FFFFFF", padding: "15px 17px", height: "120px" }}
            />

            <div className="mt-8 flex flex-wrap gap-4">
              <Button type="submit" size="lg" disabled={loading}>
                {loading ? "Sending…" : "Submit Now"}
              </Button>

              <Button type="button" variant="whatsapp" size="lg" onClick={openWhatsApp}>
                <MessageCircle size={18} />
                WhatsApp
              </Button>
            </div>
          </form>
          </div>

          {/* Right: Map */}
          <div className="h-[400px] w-full overflow-hidden lg:h-[550px]">
            <iframe
              title="Jha Builders & Suppliers — Construction Office, Kolkata"
              src="https://www.google.com/maps?q=Pelican+Residency,+Pubali+Garden,+Ramchandrapur,+Kolkata+700103,+West+Bengal&output=embed"
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
