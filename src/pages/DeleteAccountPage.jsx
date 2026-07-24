import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, AlertTriangle } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHero from "../components/PageHero";
import Button from "../components/Button";
import { authInputClass, authInputStyle, authLabelStyle } from "../components/authStyles";

export default function DeleteAccountPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // NOTE: This is a dummy delete — it does NOT actually remove the account.
    // We only show a popup and redirect to login. The user can log back in
    // with the same email & password.
    setShowPopup(true);
  };

  const handleConfirm = () => {
    setShowPopup(false);
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <PageHero
        eyebrow="Account"
        title="Delete"
        accent="Account"
        crumb="Delete Account"
        subtitle="Removing your account is permanent. Please confirm your details to continue."
        wedgeColor="#F6F7F9"
      />

      <section className="w-full" style={{ backgroundColor: "#F6F7F9" }}>
        <div className="mx-auto max-w-xl px-6 py-[70px] sm:px-8 lg:py-[100px]">
          <div
            className="rounded-xl bg-white"
            style={{ padding: "34px 30px", boxShadow: "0 1px 3px rgba(16,24,40,0.08)" }}
          >
            {/* Destructive-action warning — red here means danger, not brand */}
            <div
              className="mb-7 flex gap-3 rounded-lg"
              style={{ backgroundColor: "#FEF2F2", padding: "14px 16px" }}
            >
              <AlertTriangle size={20} className="shrink-0" style={{ color: "#B42318" }} />
              <p style={{ color: "#912018", fontFamily: "Roboto", fontSize: "14px", lineHeight: "22px" }}>
                This action cannot be undone. Your profile and saved details will be
                removed permanently.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" style={authLabelStyle}>
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  className={authInputClass}
                  style={authInputStyle}
                />
              </div>

              <div>
                <label htmlFor="password" style={authLabelStyle}>
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={handleChange}
                    required
                    placeholder="Enter your password"
                    className={authInputClass}
                    style={{ ...authInputStyle, paddingRight: "42px" }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5A6472] hover:text-[#1B2A57]"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <Button type="submit" variant="danger" size="lg" fullWidth>
                Delete my account
              </Button>

              <button
                type="button"
                onClick={() => navigate("/home")}
                className="w-full rounded-md transition-colors hover:text-[#1B2A57] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16224A]"
                style={{
                  color: "#5A6472",
                  fontFamily: "Roboto",
                  fontSize: "14px",
                  padding: "8px 0",
                }}
              >
                Cancel and go back
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />

      {/* Confirmation popup */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div
            className="w-full max-w-sm rounded-xl bg-white text-center"
            style={{ padding: "34px 30px", boxShadow: "0 20px 45px rgba(5,10,25,0.35)" }}
          >
            <div
              className="mx-auto mb-5 flex items-center justify-center rounded-full"
              style={{ width: "56px", height: "56px", backgroundColor: "#FEF2F2" }}
            >
              <AlertTriangle size={26} style={{ color: "#B42318" }} />
            </div>

            <h2
              className="font-bold"
              style={{
                color: "#010D14",
                fontFamily: '"Playfair Display", serif',
                fontSize: "22px",
                marginBottom: "10px",
              }}
            >
              Your account is deleted
            </h2>

            <p
              style={{
                color: "#5A6472",
                fontFamily: "Roboto",
                fontSize: "14px",
                lineHeight: "22px",
                marginBottom: "24px",
              }}
            >
              You will be redirected to the login page.
            </p>

            <Button onClick={handleConfirm} fullWidth>
              OK
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
