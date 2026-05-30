import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { Footer } from "../components/HomeSection";
import { useAuth } from "../context/AuthContext";
import api from "../api";

function StatCard({ icon, label, value, color }) {
  return (
    <div className="bg-white rounded-2xl p-6 flex items-center gap-4" style={{ boxShadow: "0 2px 16px rgba(11,30,61,0.07)", border: "1px solid rgba(11,30,61,0.06)" }}>
      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: `${color}15` }}>{icon}</div>
      <div>
        <p className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display',serif", color: "var(--navy)" }}>{value}</p>
        <p className="text-xs" style={{ color: "var(--muted)" }}>{label}</p>
      </div>
    </div>
  );
}

function QuickCard({ icon, title, sub, to }) {
  return (
    <Link to={to} className="no-underline">
      <div
        className="bg-white rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:-translate-y-1 h-full"
        style={{ boxShadow: "0 2px 16px rgba(11,30,61,0.07)", border: "1px solid rgba(11,30,61,0.06)" }}
      >
        <div className="text-3xl mb-3">{icon}</div>
        <h3 className="font-semibold text-sm mb-1" style={{ color: "var(--navy)" }}>{title}</h3>
        <p className="text-xs" style={{ color: "var(--muted)" }}>{sub}</p>
      </div>
    </Link>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    api.get("/jobs").then((r) => setJobs(r.data.jobs?.slice(0, 3) || [])).catch(() => {});
    api.get("/events").then((r) => setEvents(r.data.events?.slice(0, 3) || [])).catch(() => {});
  }, []);

  const isAlumni = user?.role === "alumni";

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      <Navbar />

      {/* Pending approval banner */}
      {isAlumni && !user.isApproved && (
        <div className="px-8 py-3 text-sm text-center font-medium" style={{ background: "rgba(240,165,0,0.15)", color: "#92400e", borderBottom: "1px solid rgba(240,165,0,0.3)" }}>
          ⏳ Your alumni account is pending admin approval. Some features may be limited.
        </div>
      )}

      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-3xl mb-1" style={{ fontFamily: "'Playfair Display',serif", color: "var(--navy)" }}>
            Welcome back, {user?.firstName} 👋
          </h1>
          <p className="text-sm capitalize" style={{ color: "var(--muted)" }}>
            {user?.role} • {user?.branch || "GEC Patan"} {user?.batch ? `· Batch ${user.batch}` : ""}
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard icon="💼" label="Jobs Available"  value={jobs.length || "—"}   color="#f0a500" />
          <StatCard icon="📅" label="Upcoming Events" value={events.length || "—"} color="#0b1e3d" />
          <StatCard icon="🎓" label="Role"            value={user?.role}            color="#16366f" />
          <StatCard icon="✅" label="Status"          value={user?.isApproved ? "Approved" : "Pending"} color={user?.isApproved ? "#16a34a" : "#f0a500"} />
        </div>

        {/* Quick access */}
        <h2 className="text-xl mb-4" style={{ fontFamily: "'Playfair Display',serif", color: "var(--navy)" }}>Quick Access</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <QuickCard icon="👤" title="My Profile"    sub="View & edit your details"  to="/profile" />
          <QuickCard icon="💼" title="Job Board"     sub="Browse all opportunities"  to="/jobs" />
          <QuickCard icon="📅" title="Events"        sub="See upcoming events"       to="/events" />
          <QuickCard icon="🌐" title="Directory"     sub="Find fellow alumni"        to="/directory" />
        </div>

        {/* Recent jobs */}
        {jobs.length > 0 && (
          <>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl" style={{ fontFamily: "'Playfair Display',serif", color: "var(--navy)" }}>Recent Jobs</h2>
              <Link to="/jobs" className="text-xs font-semibold no-underline" style={{ color: "var(--navy)" }}>View all →</Link>
            </div>
            <div className="grid md:grid-cols-3 gap-4 mb-10">
              {jobs.map((job) => (
                <div key={job._id} className="bg-white rounded-2xl p-5" style={{ boxShadow: "0 2px 16px rgba(11,30,61,0.07)", border: "1px solid rgba(11,30,61,0.06)" }}>
                  <p className="font-semibold text-sm mb-1" style={{ color: "var(--navy)" }}>{job.title}</p>
                  <p className="text-xs mb-2" style={{ color: "var(--muted)" }}>{job.company} · {job.location}</p>
                  <span className="text-xs px-2 py-0.5 rounded-full capitalize" style={{ background: "rgba(11,30,61,0.07)", color: "var(--navy)" }}>{job.type}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Recent events */}
        {events.length > 0 && (
          <>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl" style={{ fontFamily: "'Playfair Display',serif", color: "var(--navy)" }}>Upcoming Events</h2>
              <Link to="/events" className="text-xs font-semibold no-underline" style={{ color: "var(--navy)" }}>View all →</Link>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {events.map((ev) => (
                <div key={ev._id} className="bg-white rounded-2xl p-5" style={{ boxShadow: "0 2px 16px rgba(11,30,61,0.07)", border: "1px solid rgba(11,30,61,0.06)" }}>
                  <p className="font-semibold text-sm mb-1" style={{ color: "var(--navy)" }}>{ev.title}</p>
                  <p className="text-xs mb-1" style={{ color: "var(--muted)" }}>{ev.location}</p>
                  <p className="text-xs" style={{ color: "var(--gold)" }}>{new Date(ev.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
      <Footer />
    </div>
  );
}
