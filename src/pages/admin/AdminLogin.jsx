import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Mail } from "lucide-react";
import api from "../../api";

const NAVY = "#010D14";
const GOLD = "#FFB703";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data } = await api.post("/admin/login", form);
      localStorage.setItem("adminToken", data.token);
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Could not log in. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="relative flex min-h-screen items-center justify-center bg-cover bg-center bg-no-repeat px-5 py-10"
      style={{
        backgroundImage:
          "url('https://www.jhapcompany.com/assets/images/breadcrumbs/inr-3.jpg')",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0" style={{ backgroundColor: "#0b1420", opacity: 0.75 }} />

      <div className="relative w-full max-w-[430px]">
        {/* The logo artwork is white, so it sits on the dark field above the
            card rather than inside it, where it would disappear. */}
        <img
          src="/logo/logo-header.png"
          alt="Jha Builders & Suppliers"
          className="mx-auto mb-8 h-[90px] w-auto object-contain"
        />

        <div className="rounded-2xl bg-white p-8 shadow-2xl sm:p-10">
        <div className="mb-8 flex flex-col items-center text-center">
          <h1
            className="mt-5 font-bold"
            style={{ color: NAVY, fontFamily: '"Playfair Display", serif', fontSize: "28px" }}
          >
            Admin Login
          </h1>
          <span
            className="mt-3 block rounded-full"
            style={{ width: "50px", height: "3px", backgroundColor: GOLD }}
          />
          <p className="mt-4" style={{ color: "#333333", fontFamily: "Roboto", fontSize: "15px" }}>
            Sign in to manage the website.
          </p>
        </div>

        {error && (
          <div
            className="mb-5 rounded-lg bg-red-50 p-3 text-center text-red-700 ring-1 ring-red-200"
            style={{ fontFamily: "Roboto", fontSize: "14px" }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block font-bold uppercase"
              style={{ color: NAVY, fontFamily: "Roboto", fontSize: "12px", letterSpacing: "1px" }}
            >
              Email Address
            </label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2"
                style={{ width: "1.1rem", height: "1.1rem", color: "#8A94A6" }}
              />
              <input
                id="email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                autoComplete="email"
                placeholder="admin@gmail.com"
                className="w-full rounded-lg border border-black/10 py-3 pl-12 pr-4 outline-none transition-colors focus:border-[#FFB703]"
                style={{ color: NAVY, fontFamily: "Roboto", fontSize: "15px" }}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="mb-2 block font-bold uppercase"
              style={{ color: NAVY, fontFamily: "Roboto", fontSize: "12px", letterSpacing: "1px" }}
            >
              Password
            </label>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2"
                style={{ width: "1.1rem", height: "1.1rem", color: "#8A94A6" }}
              />
              <input
                id="password"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                autoComplete="current-password"
                placeholder="••••••••"
                className="w-full rounded-lg border border-black/10 py-3 pl-12 pr-4 outline-none transition-colors focus:border-[#FFB703]"
                style={{ color: NAVY, fontFamily: "Roboto", fontSize: "15px" }}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full rounded-lg font-bold uppercase transition-all duration-300 hover:bg-[#010D14] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
            style={{
              backgroundColor: GOLD,
              color: NAVY,
              fontFamily: "Roboto",
              fontSize: "15px",
              padding: "15px",
            }}
          >
            {loading ? "Signing in…" : "Login"}
          </button>
        </form>
        </div>
      </div>
    </div>
  );
}
