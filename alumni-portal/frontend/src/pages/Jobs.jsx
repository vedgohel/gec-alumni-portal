import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { Footer } from "../components/HomeSection";
import { useAuth } from "../context/AuthContext";
import api from "../api";

export default function Jobs() {
  const { user }   = useAuth();
  const [jobs, setJobs]       = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter]   = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", company: "", location: "", type: "full-time", description: "", applyLink: "" });
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    api.get("/jobs").then((r) => setJobs(r.data.jobs || [])).finally(() => setLoading(false));
  }, []);

  const types = ["all", "full-time", "part-time", "internship", "contract"];
  const filtered = filter === "all" ? jobs : jobs.filter((j) => j.type === filter);

  const handlePost = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const { data } = await api.post("/jobs", form);
      setJobs((j) => [data.job, ...j]);
      setForm({ title: "", company: "", location: "", type: "full-time", description: "", applyLink: "" });
      setShowForm(false);
      setMsg("✅ Job posted!");
      setTimeout(() => setMsg(""), 3000);
    } catch (err) {
      setMsg("❌ " + (err.response?.data?.message || "Failed"));
    }
    setSubmitting(false);
  };

  const typeColors = { "full-time": { bg: "#dbeafe", c: "#1e40af" }, "part-time": { bg: "#f3e8ff", c: "#6b21a8" }, "internship": { bg: "#dcfce7", c: "#166534" }, "contract": { bg: "#fef9c3", c: "#854d0e" } };

  const inputCls = "w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200";
  const inputStyle = { background: "white", border: "1.5px solid #e2e8f0", color: "var(--text)" };

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h1 className="text-3xl mb-1" style={{ fontFamily: "'Playfair Display',serif", color: "var(--navy)" }}>Job Board</h1>
            <p className="text-sm" style={{ color: "var(--muted)" }}>Opportunities shared by alumni</p>
          </div>
          {user?.role === "alumni" && (
            <button onClick={() => setShowForm((v) => !v)} className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200" style={{ background: "var(--navy)", color: "white" }}>
              {showForm ? "Cancel" : "+ Post a Job"}
            </button>
          )}
        </div>

        {msg && <div className="mb-4 px-4 py-3 rounded-xl text-sm" style={{ background: "rgba(11,30,61,0.06)", color: "var(--navy)" }}>{msg}</div>}

        {/* Post job form */}
        {showForm && (
          <form onSubmit={handlePost} className="bg-white rounded-2xl p-6 mb-6" style={{ boxShadow: "0 2px 20px rgba(11,30,61,0.07)", border: "1px solid rgba(11,30,61,0.06)" }}>
            <h3 className="text-lg mb-4" style={{ fontFamily: "'Playfair Display',serif", color: "var(--navy)" }}>Post a Job</h3>
            <div className="grid grid-cols-2 gap-4 mb-4">
              {[["Job Title","title","Software Engineer"],["Company","company","Google, TCS…"],["Location","location","Bangalore / Remote"],["Apply Link","applyLink","https://…"]].map(([label,name,ph]) => (
                <div key={name}>
                  <label className="block text-xs font-semibold mb-1 uppercase tracking-wide" style={{ color: "var(--navy)" }}>{label}</label>
                  <input name={name} value={form[name]} onChange={(e) => setForm((f) => ({ ...f, [name]: e.target.value }))} placeholder={ph} required={name !== "applyLink"} className={inputCls} style={inputStyle} />
                </div>
              ))}
            </div>
            <div className="mb-4">
              <label className="block text-xs font-semibold mb-1 uppercase tracking-wide" style={{ color: "var(--navy)" }}>Type</label>
              <select value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))} className={inputCls} style={inputStyle}>
                {["full-time","part-time","internship","contract"].map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <button type="submit" disabled={submitting} className="px-6 py-2.5 rounded-xl text-sm font-semibold" style={{ background: "var(--navy)", color: "white" }}>
              {submitting ? "Posting…" : "Post Job →"}
            </button>
          </form>
        )}

        {/* Filter tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {types.map((t) => (
            <button key={t} onClick={() => setFilter(t)}
              className="px-4 py-1.5 rounded-full text-xs font-semibold capitalize transition-all duration-200"
              style={{ background: filter === t ? "var(--navy)" : "white", color: filter === t ? "white" : "var(--muted)", boxShadow: "0 1px 6px rgba(11,30,61,0.08)" }}
            >{t}</button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-20" style={{ color: "var(--muted)" }}>Loading jobs…</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20" style={{ color: "var(--muted)" }}>No jobs found.</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((job) => {
              const tc = typeColors[job.type] || { bg: "rgba(11,30,61,0.08)", c: "var(--navy)" };
              return (
                <div key={job._id} className="bg-white rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 flex flex-col" style={{ boxShadow: "0 2px 20px rgba(11,30,61,0.07)", border: "1px solid rgba(11,30,61,0.06)" }}>
                  <div className="flex justify-between items-start mb-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0" style={{ background: "linear-gradient(135deg,var(--navy),var(--navy2))", color: "var(--gold)" }}>
                      {job.company?.[0]?.toUpperCase()}
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-full font-semibold capitalize" style={{ background: tc.bg, color: tc.c }}>{job.type}</span>
                  </div>
                  <h3 className="font-semibold mb-1 text-sm" style={{ color: "var(--navy)" }}>{job.title}</h3>
                  <p className="text-xs mb-1 font-medium" style={{ color: "var(--navy2)" }}>{job.company}</p>
                  <p className="text-xs mb-3" style={{ color: "var(--muted)" }}>📍 {job.location}</p>
                  {job.description && <p className="text-xs leading-relaxed mb-4 flex-1" style={{ color: "var(--muted)" }}>{job.description}</p>}
                  <div className="flex items-center justify-between mt-auto pt-3" style={{ borderTop: "1px solid #edf1f8" }}>
                    <p className="text-xs" style={{ color: "var(--muted)" }}>by {job.postedBy?.firstName || "Alumni"}</p>
                    {job.applyLink && (
                      <a href={job.applyLink} target="_blank" rel="noreferrer" className="text-xs px-3 py-1.5 rounded-lg font-semibold no-underline transition-all duration-200 hover:opacity-80" style={{ background: "var(--navy)", color: "white" }}>Apply →</a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
