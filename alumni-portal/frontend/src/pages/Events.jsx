import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { Footer } from "../components/HomeSection";
import { useAuth } from "../context/AuthContext";
import api from "../api";

export default function Events() {
  const { user }    = useAuth();
  const [events, setEvents]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/events")
      .then((r) => setEvents(r.data.events || []))
      .finally(() => setLoading(false));
  }, []);

  const handleAttend = async (id) => {
    if (!user) return;
    const { data } = await api.post(`/events/${id}/attend`);
    setEvents((ev) =>
      ev.map((e) => {
        if (e._id !== id) return e;
        const attended = e.attendees?.includes(user._id);
        return {
          ...e,
          attendees: attended
            ? e.attendees.filter((a) => a !== user._id)
            : [...(e.attendees || []), user._id],
        };
      })
    );
  };

  const typeColor = { reunion: "blue", webinar: "green", networking: "yellow", other: "navy" };
  const typeBg = { reunion: "#dbeafe", webinar: "#dcfce7", networking: "#fef9c3", other: "rgba(11,30,61,0.08)" };
  const typeText = { reunion: "#1e40af", webinar: "#166534", networking: "#854d0e", other: "var(--navy)" };

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-10">
        <h1 className="text-3xl mb-2" style={{ fontFamily: "'Playfair Display',serif", color: "var(--navy)" }}>Upcoming Events</h1>
        <p className="text-sm mb-8" style={{ color: "var(--muted)" }}>Stay connected with the alumni community</p>

        {loading ? (
          <div className="text-center py-20" style={{ color: "var(--muted)" }}>Loading events…</div>
        ) : events.length === 0 ? (
          <div className="text-center py-20" style={{ color: "var(--muted)" }}>No events scheduled yet.</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {events.map((ev) => {
              const d = new Date(ev.date);
              const attending = user && ev.attendees?.includes(user._id);
              return (
                <div key={ev._id} className="bg-white rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1" style={{ boxShadow: "0 2px 20px rgba(11,30,61,0.07)", border: "1px solid rgba(11,30,61,0.06)" }}>
                  {/* Date banner */}
                  <div className="flex items-center justify-between px-5 py-4" style={{ background: "linear-gradient(135deg,var(--navy),var(--navy2))" }}>
                    <div>
                      <div className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display',serif", color: "var(--gold)" }}>{d.getDate()}</div>
                      <div className="text-xs font-semibold uppercase" style={{ color: "rgba(255,255,255,0.65)" }}>{d.toLocaleString("en-IN", { month: "long" })} {d.getFullYear()}</div>
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-full font-semibold capitalize" style={{ background: typeBg[ev.type] || typeBg.other, color: typeText[ev.type] || typeText.other }}>{ev.type}</span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold mb-1" style={{ color: "var(--navy)" }}>{ev.title}</h3>
                    {ev.location && <p className="text-xs mb-2" style={{ color: "var(--muted)" }}>📍 {ev.location}</p>}
                    {ev.description && <p className="text-xs leading-relaxed mb-4" style={{ color: "var(--muted)" }}>{ev.description}</p>}
                    <div className="flex items-center justify-between">
                      <span className="text-xs" style={{ color: "var(--muted)" }}>{ev.attendees?.length || 0} attending</span>
                      {user && (
                        <button
                          onClick={() => handleAttend(ev._id)}
                          className="text-xs px-3 py-1.5 rounded-lg font-semibold transition-all duration-200"
                          style={{
                            background: attending ? "rgba(22,163,74,0.12)" : "var(--navy)",
                            color: attending ? "#166534" : "white",
                          }}
                        >
                          {attending ? "✓ Attending" : "Attend →"}
                        </button>
                      )}
                    </div>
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
