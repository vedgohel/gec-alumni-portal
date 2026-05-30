import { useState, useEffect } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navLinks = [
  { label: "Home",      to: "/" },
  { label: "Events",    to: "/events" },
  { label: "Jobs",      to: "/jobs" },
  { label: "Directory", to: "/directory" },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const handleLogout = () => { logout(); navigate("/"); };

  return (
    <nav
      className="sticky top-0 z-50 transition-shadow duration-300"
      style={{
        background: "linear-gradient(135deg, #0b1e3d 0%, #16366f 100%)",
        boxShadow: scrolled ? "0 4px 24px rgba(11,30,61,0.45)" : "none",
      }}
    >
      {/* ── Main bar */}
      <div className="flex justify-between items-center px-6 md:px-10 h-16">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3 no-underline">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center font-bold text-base flex-shrink-0"
            style={{ background: "var(--gold)", color: "var(--navy)", fontFamily: "Playfair Display, serif" }}
          >
            G
          </div>
          <span
            className="text-white text-base leading-tight hidden sm:block"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            GEC Patan <span style={{ color: "var(--gold)" }}>Alumni</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              className="text-sm transition-all duration-200 no-underline pb-0.5 border-b-2"
              style={{
                color: location.pathname === to ? "var(--gold)" : "rgba(255,255,255,0.72)",
                borderBottomColor: location.pathname === to ? "var(--gold)" : "transparent",
              }}
            >
              {label}
            </Link>
          ))}

          {user?.role === "admin" && (
            <Link
              to="/admin"
              className="text-sm no-underline pb-0.5 border-b-2"
              style={{
                color: location.pathname.startsWith("/admin") ? "var(--gold)" : "rgba(255,255,255,0.72)",
                borderBottomColor: location.pathname.startsWith("/admin") ? "var(--gold)" : "transparent",
              }}
            >
              Admin
            </Link>
          )}
        </div>

        {/* Auth buttons */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link
                to="/dashboard"
                className="hidden md:flex items-center gap-2 no-underline"
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold"
                  style={{ background: "rgba(240,165,0,0.2)", color: "var(--gold)", border: "1.5px solid var(--gold)" }}
                >
                  {user.firstName?.[0]?.toUpperCase()}
                </div>
                <span className="text-white text-sm">{user.firstName}</span>
              </Link>
              <button
                onClick={handleLogout}
                className="text-xs font-semibold px-4 py-1.5 rounded-lg transition-all duration-200"
                style={{ background: "rgba(255,255,255,0.1)", color: "white", border: "1px solid rgba(255,255,255,0.2)" }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => navigate("/login")}
                className="text-sm text-white transition-opacity hover:opacity-75"
              >
                Login
              </button>
              <button
                onClick={() => navigate("/register")}
                className="text-sm font-semibold px-5 py-2 rounded-lg transition-all duration-200"
                style={{ background: "var(--gold)", color: "var(--navy)" }}
              >
                Register
              </button>
            </>
          )}

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white text-xl ml-1"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-3" style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          {navLinks.map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              onClick={() => setMenuOpen(false)}
              className="text-sm text-white no-underline py-1"
            >
              {label}
            </Link>
          ))}
          {user?.role === "admin" && (
            <Link to="/admin" onClick={() => setMenuOpen(false)} className="text-sm no-underline" style={{ color: "var(--gold)" }}>Admin Panel</Link>
          )}
        </div>
      )}

      {/* Ticker */}
      <div
        className="overflow-hidden whitespace-nowrap text-xs font-semibold py-1.5 select-none"
        style={{ background: "var(--gold)", color: "var(--navy)" }}
      >
        <span className="inline-block animate-ticker">
          🎓 Alumni Meet 2026 — Registration Open! &nbsp;|&nbsp; 📢 50+ Companies Hiring Through Alumni Network &nbsp;|&nbsp; 🌟 Mentorship Program Applications Live &nbsp;|&nbsp; 🏆 GEC Patan celebrates 35 years of excellence &nbsp;|&nbsp; 📅 Webinar on Career Growth — 5 July 2026 &nbsp;|&nbsp; 🎓 Alumni Meet 2026 — Registration Open! &nbsp;|&nbsp; 📢 50+ Companies Hiring Through Alumni Network &nbsp;|&nbsp; 🌟 Mentorship Program Applications Live &nbsp;|&nbsp;
        </span>
      </div>
    </nav>
  );
}
