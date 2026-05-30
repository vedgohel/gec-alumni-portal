import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { Footer } from "../components/HomeSection";
import api from "../api";

const tabs = ["Overview", "Pending Approvals", "All Users", "Events", "Jobs"];

function Badge({ children, color }) {
  const colors = {
    green:  { bg: "#dcfce7", color: "#166534" },
    yellow: { bg: "#fef9c3", color: "#854d0e" },
    red:    { bg: "#fee2e2", color: "#991b1b" },
    blue:   { bg: "#dbeafe", color: "#1e40af" },
    navy:   { bg: "rgba(11,30,61,0.08)", color: "var(--navy)" },
  };
  const c = colors[color] || colors.navy;
  return (
    <span className="text-xs px-2.5 py-0.5 rounded-full font-medium" style={c}>{children}</span>
  );
}

export default function Admin() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [stats,     setStats]     = useState({});
  const [users,     setUsers]     = useState([]);
  const [events,    setEvents]    = useState([]);
  const [jobs,      setJobs]      = useState([]);
  const [loading,   setLoading]   = useState(false);
  const [msg,       setMsg]       = useState("");

  // New event form
  const [eventForm, setEventForm] = useState({ title: "", description: "", date: "", location: "", type: "reunion" });
  // New job form
  const [jobForm,   setJobForm]   = useState({ title: "", company: "", location: "", type: "full-time", description: "", applyLink: "" });

  const flash = (text) => { setMsg(text); setTimeout(() => setMsg(""), 3000); };

  useEffect(() => {
    api.get("/admin/stats").then((r) => setStats(r.data.stats)).catch(() => {});
  }, []);

  useEffect(() => {
    if (activeTab === "Pending Approvals" || activeTab === "All Users") {
      const q = activeTab === "Pending Approvals" ? "?role=alumni&approved=false" : "";
      api.get(`/admin/users${q}`).then((r) => setUsers(r.data.users)).catch(() => {});
    }
    if (activeTab === "Events") {
      api.get("/events").then((r) => setEvents(r.data.events)).catch(() => {});
    }
    if (activeTab === "Jobs") {
      api.get("/jobs").then((r) => setJobs(r.data.jobs)).catch(() => {});
    }
  }, [activeTab]);

  const approveUser = async (id) => {
    await api.patch(`/admin/users/${id}/approve`);
    setUsers((u) => u.filter((x) => x._id !== id));
    flash("✅ User approved!");
  };

  const toggleActive = async (id) => {
    const { data } = await api.patch(`/admin/users/${id}/toggle-active`);
    setUsers((u) => u.map((x) => x._id === id ? { ...x, isActive: data.user.isActive } : x));
    flash(data.message);
  };

  const deleteUser = async (id) => {
    if (!confirm("Delete this user?")) return;
    await api.delete(`/admin/users/${id}`);
    setUsers((u) => u.filter((x) => x._id !== id));
    flash("🗑 User deleted.");
  };

  const createEvent = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/events", eventForm);
      setEvents((ev) => [data.event, ...ev]);
      setEventForm({ title: "", description: "", date: "", location: "", type: "reunion" });
      flash("✅ Event created!");
    } catch (err) { flash("❌ " + (err.response?.data?.message || "Failed")); }
    setLoading(false);
  };

  const deleteEvent = async (id) => {
    if (!confirm("Delete event?")) return;
    await api.delete(`/events/${id}`);
    setEvents((ev) => ev.filter((e) => e._id !== id));
    flash("🗑 Event deleted.");
  };

  const createJob = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/jobs", jobForm);
      setJobs((j) => [data.job, ...j]);
      setJobForm({ title: "", company: "", location: "", type: "full-time", description: "", applyLink: "" });
      flash("✅ Job posted!");
    } catch (err) { flash("❌ " + (err.response?.data?.message || "Failed")); }
    setLoading(false);
  };

  const deleteJob = async (id) => {
    if (!confirm("Delete job?")) return;
    await api.delete(`/jobs/${id}`);
    setJobs((j) => j.filter((x) => x._id !== id));
    flash("🗑 Job deleted.");
  };

  const inputCls = "w-full px-3 py-2.5 rounded-xl text-sm outline-none transition-all duration-200";
  const inputStyle = { background: "#f8fafc", border: "1.5px solid #e2e8f0", color: "var(--text)" };

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl mb-1" style={{ fontFamily: "'Playfair Display',serif", color: "var(--navy)" }}>Admin Panel</h1>
          <p className="text-sm" style={{ color: "var(--muted)" }}>Manage users, events, and job postings</p>
        </div>

        {/* Flash message */}
        {msg && (
          <div className="mb-4 px-4 py-3 rounded-xl text-sm font-medium" style={{ background: "rgba(11,30,61,0.06)", color: "var(--navy)" }}>{msg}</div>
        )}

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-white p-1 rounded-xl w-fit" style={{ boxShadow: "0 1px 8px rgba(11,30,61,0.07)" }}>
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
              style={{
                background: activeTab === tab ? "var(--navy)" : "transparent",
                color: activeTab === tab ? "white" : "var(--muted)",
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* ── OVERVIEW ── */}
        {activeTab === "Overview" && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Total Users",   value: stats.total,    icon: "👥", color: "var(--navy)" },
              { label: "Alumni",         value: stats.alumni,   icon: "🎓", color: "#16366f" },
              { label: "Students",       value: stats.students, icon: "📚", color: "#1d4ed8" },
              { label: "Pending Approval", value: stats.pending, icon: "⏳", color: "#d97706" },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-2xl p-6" style={{ boxShadow: "0 2px 16px rgba(11,30,61,0.07)", border: "1px solid rgba(11,30,61,0.06)" }}>
                <div className="text-3xl mb-2">{s.icon}</div>
                <div className="text-3xl font-bold mb-1" style={{ fontFamily: "'Playfair Display',serif", color: s.color }}>{s.value ?? "—"}</div>
                <div className="text-xs" style={{ color: "var(--muted)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* ── PENDING APPROVALS ── */}
        {activeTab === "Pending Approvals" && (
          <div className="bg-white rounded-2xl overflow-hidden" style={{ boxShadow: "0 2px 16px rgba(11,30,61,0.07)", border: "1px solid rgba(11,30,61,0.06)" }}>
            {users.length === 0 ? (
              <div className="p-12 text-center" style={{ color: "var(--muted)" }}>🎉 No pending approvals</div>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ borderBottom: "1px solid #edf1f8" }}>
                    {["Name", "Email", "Branch", "Batch", "Actions"].map((h) => (
                      <th key={h} className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--muted)" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id} style={{ borderBottom: "1px solid #f8fafc" }}>
                      <td className="px-5 py-3 font-medium" style={{ color: "var(--navy)" }}>{u.firstName} {u.lastName}</td>
                      <td className="px-5 py-3" style={{ color: "var(--muted)" }}>{u.email}</td>
                      <td className="px-5 py-3" style={{ color: "var(--muted)" }}>{u.branch || "—"}</td>
                      <td className="px-5 py-3" style={{ color: "var(--muted)" }}>{u.batch || "—"}</td>
                      <td className="px-5 py-3">
                        <button onClick={() => approveUser(u._id)} className="text-xs px-3 py-1.5 rounded-lg font-semibold mr-2 transition-all hover:opacity-80" style={{ background: "var(--navy)", color: "white" }}>Approve</button>
                        <button onClick={() => deleteUser(u._id)} className="text-xs px-3 py-1.5 rounded-lg font-semibold transition-all hover:opacity-80" style={{ background: "rgba(220,38,38,0.1)", color: "#dc2626" }}>Reject</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* ── ALL USERS ── */}
        {activeTab === "All Users" && (
          <div className="bg-white rounded-2xl overflow-hidden" style={{ boxShadow: "0 2px 16px rgba(11,30,61,0.07)", border: "1px solid rgba(11,30,61,0.06)" }}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ borderBottom: "1px solid #edf1f8" }}>
                    {["Name", "Email", "Role", "Status", "Approved", "Actions"].map((h) => (
                      <th key={h} className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--muted)" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id} style={{ borderBottom: "1px solid #f8fafc" }}>
                      <td className="px-5 py-3 font-medium" style={{ color: "var(--navy)" }}>{u.firstName} {u.lastName}</td>
                      <td className="px-5 py-3" style={{ color: "var(--muted)" }}>{u.email}</td>
                      <td className="px-5 py-3"><Badge color={u.role === "admin" ? "red" : u.role === "alumni" ? "blue" : "green"}>{u.role}</Badge></td>
                      <td className="px-5 py-3"><Badge color={u.isActive ? "green" : "red"}>{u.isActive ? "Active" : "Inactive"}</Badge></td>
                      <td className="px-5 py-3"><Badge color={u.isApproved ? "green" : "yellow"}>{u.isApproved ? "Yes" : "Pending"}</Badge></td>
                      <td className="px-5 py-3 flex gap-2">
                        <button onClick={() => toggleActive(u._id)} className="text-xs px-2 py-1 rounded-lg" style={{ background: "rgba(11,30,61,0.07)", color: "var(--navy)" }}>{u.isActive ? "Deactivate" : "Activate"}</button>
                        <button onClick={() => deleteUser(u._id)} className="text-xs px-2 py-1 rounded-lg" style={{ background: "rgba(220,38,38,0.1)", color: "#dc2626" }}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── EVENTS ── */}
        {activeTab === "Events" && (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Create form */}
            <div className="bg-white rounded-2xl p-6" style={{ boxShadow: "0 2px 16px rgba(11,30,61,0.07)", border: "1px solid rgba(11,30,61,0.06)" }}>
              <h3 className="text-lg mb-5" style={{ fontFamily: "'Playfair Display',serif", color: "var(--navy)" }}>Create Event</h3>
              <form onSubmit={createEvent} className="flex flex-col gap-3">
                {[
                  { label: "Title",    name: "title",       placeholder: "Alumni Meet 2026" },
                  { label: "Location", name: "location",    placeholder: "GEC Campus, Patan" },
                  { label: "Date",     name: "date",        type: "datetime-local" },
                ].map(({ label, name, type, placeholder }) => (
                  <div key={name}>
                    <label className="block text-xs font-semibold mb-1 uppercase tracking-wide" style={{ color: "var(--navy)" }}>{label}</label>
                    <input name={name} type={type || "text"} value={eventForm[name]} onChange={(e) => setEventForm((f) => ({ ...f, [name]: e.target.value }))} placeholder={placeholder} required className={inputCls} style={inputStyle} />
                  </div>
                ))}
                <div>
                  <label className="block text-xs font-semibold mb-1 uppercase tracking-wide" style={{ color: "var(--navy)" }}>Type</label>
                  <select name="type" value={eventForm.type} onChange={(e) => setEventForm((f) => ({ ...f, type: e.target.value }))} className={inputCls} style={inputStyle}>
                    {["reunion", "webinar", "networking", "other"].map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1 uppercase tracking-wide" style={{ color: "var(--navy)" }}>Description</label>
                  <textarea name="description" value={eventForm.description} onChange={(e) => setEventForm((f) => ({ ...f, description: e.target.value }))} rows={3} className={inputCls} style={inputStyle} placeholder="Event details…" />
                </div>
                <button type="submit" disabled={loading} className="py-2.5 rounded-xl text-sm font-semibold mt-1" style={{ background: "var(--navy)", color: "white" }}>
                  {loading ? "Creating…" : "Create Event →"}
                </button>
              </form>
            </div>

            {/* List */}
            <div className="flex flex-col gap-3 max-h-screen overflow-y-auto pr-1">
              {events.length === 0 && <p className="text-sm" style={{ color: "var(--muted)" }}>No events yet.</p>}
              {events.map((ev) => (
                <div key={ev._id} className="bg-white rounded-2xl p-5 flex justify-between items-start" style={{ boxShadow: "0 2px 12px rgba(11,30,61,0.06)", border: "1px solid rgba(11,30,61,0.06)" }}>
                  <div>
                    <p className="font-semibold text-sm mb-1" style={{ color: "var(--navy)" }}>{ev.title}</p>
                    <p className="text-xs mb-1" style={{ color: "var(--muted)" }}>{ev.location}</p>
                    <p className="text-xs" style={{ color: "var(--gold)" }}>{new Date(ev.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
                  </div>
                  <button onClick={() => deleteEvent(ev._id)} className="text-xs px-2 py-1 rounded-lg ml-4 flex-shrink-0" style={{ background: "rgba(220,38,38,0.1)", color: "#dc2626" }}>Delete</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── JOBS ── */}
        {activeTab === "Jobs" && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6" style={{ boxShadow: "0 2px 16px rgba(11,30,61,0.07)", border: "1px solid rgba(11,30,61,0.06)" }}>
              <h3 className="text-lg mb-5" style={{ fontFamily: "'Playfair Display',serif", color: "var(--navy)" }}>Post a Job</h3>
              <form onSubmit={createJob} className="flex flex-col gap-3">
                {[
                  { label: "Job Title",  name: "title",     placeholder: "Software Engineer" },
                  { label: "Company",    name: "company",   placeholder: "Google, TCS…" },
                  { label: "Location",   name: "location",  placeholder: "Bangalore / Remote" },
                  { label: "Apply Link", name: "applyLink", placeholder: "https://..." },
                ].map(({ label, name, placeholder }) => (
                  <div key={name}>
                    <label className="block text-xs font-semibold mb-1 uppercase tracking-wide" style={{ color: "var(--navy)" }}>{label}</label>
                    <input name={name} type="text" value={jobForm[name]} onChange={(e) => setJobForm((f) => ({ ...f, [name]: e.target.value }))} placeholder={placeholder} required={name !== "applyLink"} className={inputCls} style={inputStyle} />
                  </div>
                ))}
                <div>
                  <label className="block text-xs font-semibold mb-1 uppercase tracking-wide" style={{ color: "var(--navy)" }}>Type</label>
                  <select value={jobForm.type} onChange={(e) => setJobForm((f) => ({ ...f, type: e.target.value }))} className={inputCls} style={inputStyle}>
                    {["full-time", "part-time", "internship", "contract"].map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <button type="submit" disabled={loading} className="py-2.5 rounded-xl text-sm font-semibold mt-1" style={{ background: "var(--navy)", color: "white" }}>
                  {loading ? "Posting…" : "Post Job →"}
                </button>
              </form>
            </div>

            <div className="flex flex-col gap-3 max-h-screen overflow-y-auto pr-1">
              {jobs.length === 0 && <p className="text-sm" style={{ color: "var(--muted)" }}>No jobs yet.</p>}
              {jobs.map((job) => (
                <div key={job._id} className="bg-white rounded-2xl p-5 flex justify-between items-start" style={{ boxShadow: "0 2px 12px rgba(11,30,61,0.06)", border: "1px solid rgba(11,30,61,0.06)" }}>
                  <div>
                    <p className="font-semibold text-sm mb-1" style={{ color: "var(--navy)" }}>{job.title}</p>
                    <p className="text-xs mb-1" style={{ color: "var(--muted)" }}>{job.company} · {job.location}</p>
                    <Badge color="navy">{job.type}</Badge>
                  </div>
                  <button onClick={() => deleteJob(job._id)} className="text-xs px-2 py-1 rounded-lg ml-4 flex-shrink-0" style={{ background: "rgba(220,38,38,0.1)", color: "#dc2626" }}>Delete</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
