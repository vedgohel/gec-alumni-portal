import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { Footer } from "../components/HomeSection";
import api from "../api";

export default function Directory() {
  const [users,   setUsers]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [search,  setSearch]  = useState("");

  useEffect(() => {
    api.get("/admin/users?role=alumni&approved=true")
      .then((r) => setUsers(r.data.users || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = users.filter((u) => {
    const q = search.toLowerCase();
    return (
      !q ||
      u.firstName?.toLowerCase().includes(q) ||
      u.lastName?.toLowerCase().includes(q) ||
      u.branch?.toLowerCase().includes(q) ||
      u.currentCompany?.toLowerCase().includes(q) ||
      u.batch?.includes(q)
    );
  });

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-10">
        <h1 className="text-3xl mb-2" style={{ fontFamily: "'Playfair Display',serif", color: "var(--navy)" }}>Alumni Directory</h1>
        <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>Connect with fellow graduates</p>

        {/* Search */}
        <div className="mb-8 max-w-md">
          <input
            placeholder="Search by name, company, branch, batch…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-3 rounded-xl text-sm outline-none"
            style={{ background: "white", border: "1.5px solid #e2e8f0", color: "var(--text)", boxShadow: "0 2px 8px rgba(11,30,61,0.05)" }}
          />
        </div>

        {loading ? (
          <div className="text-center py-20" style={{ color: "var(--muted)" }}>Loading directory…</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20" style={{ color: "var(--muted)" }}>No alumni found.</div>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((u) => (
              <div key={u._id} className="bg-white rounded-2xl p-5 text-center transition-all duration-300 hover:-translate-y-1" style={{ boxShadow: "0 2px 16px rgba(11,30,61,0.07)", border: "1px solid rgba(11,30,61,0.06)" }}>
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-bold mx-auto mb-3" style={{ background: "linear-gradient(135deg,var(--navy),var(--navy2))", color: "var(--gold)", fontFamily: "Playfair Display,serif" }}>
                  {u.firstName?.[0]?.toUpperCase()}
                </div>
                <p className="font-semibold text-sm mb-0.5" style={{ color: "var(--navy)" }}>{u.firstName} {u.lastName}</p>
                {u.currentPosition && <p className="text-xs mb-0.5" style={{ color: "var(--navy2)" }}>{u.currentPosition}</p>}
                {u.currentCompany  && <p className="text-xs mb-2" style={{ color: "var(--muted)" }}>{u.currentCompany}</p>}
                <div className="flex flex-wrap gap-1 justify-center">
                  {u.batch  && <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(240,165,0,0.12)", color: "#92400e" }}>{u.batch}</span>}
                  {u.branch && <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(11,30,61,0.07)", color: "var(--navy)" }}>{u.branch.split(" ")[0]}</span>}
                </div>
                {u.linkedIn && (
                  <a href={u.linkedIn} target="_blank" rel="noreferrer" className="mt-3 block text-xs font-semibold no-underline" style={{ color: "var(--navy)" }}>LinkedIn →</a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
