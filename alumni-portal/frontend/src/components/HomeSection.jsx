// ── StatsBar
export function StatsBar() {
  const stats = [
    { num: "8,500+", label: "Alumni Worldwide" },
    { num: "35+",    label: "Years of Excellence" },
    { num: "200+",   label: "Companies Represented" },
    { num: "12",     label: "Upcoming Events" },
  ];
  return (
    <div className="flex justify-around items-center py-5 flex-wrap gap-4 px-6" style={{ background: "var(--navy)" }}>
      {stats.map((s, i) => (
        <div key={i} className="flex items-center gap-0">
          {i > 0 && <div className="hidden md:block h-8 w-px mx-6" style={{ background: "rgba(255,255,255,0.12)" }} />}
          <div className="text-center">
            <div className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display',serif", color: "var(--gold)" }}>{s.num}</div>
            <div className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.5)" }}>{s.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Section Header helper
function SectionHeader({ title, dark }) {
  return (
    <div className="flex items-center gap-4 mb-8">
      <div className="flex-1 h-px" style={{ background: dark ? "linear-gradient(to right,rgba(240,165,0,0.35),transparent)" : "linear-gradient(to right,#d0daf0,transparent)" }} />
      <h2 className="text-2xl whitespace-nowrap" style={{ fontFamily: "'Playfair Display',serif", color: dark ? "white" : "var(--navy)" }}>{title}</h2>
      <div className="flex-1 h-px" style={{ background: dark ? "linear-gradient(to left,rgba(240,165,0,0.35),transparent)" : "linear-gradient(to left,#d0daf0,transparent)" }} />
    </div>
  );
}

// ── Card helper
function Card({ children, className = "" }) {
  return (
    <div
      className={`bg-white rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 ${className}`}
      style={{ boxShadow: "0 2px 20px rgba(11,30,61,0.07)", border: "1px solid rgba(11,30,61,0.06)" }}
    >
      {children}
    </div>
  );
}

// ── SpotlightAndNews
const newsItems = [
  { title: "Alumni Meet 2026",        excerpt: "Join us for the annual alumni gathering this June. Registrations now open." },
  { title: "50+ New Job Opportunities", excerpt: "Top companies hiring through the alumni referral network this quarter." },
  { title: "Mentorship Program Launch", excerpt: "Batch 2015–2020 alumni guiding current students for career growth." },
  { title: "Scholarship Fund Drive",   excerpt: "Help raise ₹25 lakhs for deserving students from rural backgrounds." },
];

export function SpotlightAndNews() {
  return (
    <section className="py-14 px-6 md:px-10" style={{ background: "var(--bg)" }}>
      <SectionHeader title="Spotlight & News" />
      <div className="grid md:grid-cols-2 gap-7 max-w-6xl mx-auto">
        {/* Spotlight */}
        <Card>
          <h3 className="text-lg mb-5 flex items-center gap-2" style={{ fontFamily: "'Playfair Display',serif", color: "var(--navy)" }}>
            <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm" style={{ background: "linear-gradient(135deg,var(--navy),var(--navy2))", color: "white" }}>▶</span>
            Alumni Spotlight
          </h3>
          <div className="rounded-xl flex flex-col items-center justify-center cursor-pointer mb-5 relative overflow-hidden" style={{ background: "linear-gradient(135deg,var(--navy) 0%,var(--navy2) 100%)", height: "160px" }}>
            <div className="absolute inset-0 pulse-glow" style={{ background: "radial-gradient(circle at 30% 30%,rgba(240,165,0,0.2),transparent 60%)" }} />
            <div className="w-14 h-14 rounded-full flex items-center justify-center text-xl z-10 hover:scale-110 transition-transform duration-300" style={{ background: "rgba(240,165,0,0.9)", color: "var(--navy)" }}>▶</div>
            <p className="text-xs mt-3 z-10" style={{ color: "rgba(255,255,255,0.6)" }}>Watch: Alumni Success Stories</p>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>Discover how GEC Patan alumni are making an impact globally — from startups in Silicon Valley to research labs in Europe.</p>
        </Card>

        {/* News */}
        <Card>
          <h3 className="text-lg mb-5 flex items-center gap-2" style={{ fontFamily: "'Playfair Display',serif", color: "var(--navy)" }}>
            <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm" style={{ background: "linear-gradient(135deg,var(--navy),var(--navy2))", color: "white" }}>📰</span>
            Alumni News
          </h3>
          {newsItems.map((item, i) => (
            <div key={i} className="flex gap-3 py-3 cursor-pointer transition-all duration-200 hover:pl-1.5" style={{ borderBottom: i < newsItems.length - 1 ? "1px solid #edf1f8" : "none" }}>
              <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: "var(--gold)" }} />
              <div>
                <p className="text-sm font-semibold mb-0.5" style={{ color: "var(--navy)" }}>{item.title}</p>
                <p className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>{item.excerpt}</p>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </section>
  );
}

// ── EventsAndBuzz
const events = [
  { day: "15", month: "Jun", title: "Alumni Meet 2026",       sub: "GEC Campus, Patan · Annual Reunion" },
  { day: "05", month: "Jul", title: "Career Growth Webinar",  sub: "Online · 3:00 PM IST" },
  { day: "12", month: "Aug", title: "Networking Night",       sub: "Ahmedabad · Industry Connect" },
];
const buzzItems = [
  "GEC Patan's robotics team wins national championship for the 3rd consecutive year",
  "New AI research lab inaugurated with alumni funding of ₹1.2 crore",
  "Two alumni shortlisted for Forbes 30 Under 30 India 2026",
  "Campus startup incubator onboards 8 new ventures this semester",
  "International collaboration with TU Delft announced for student exchanges",
];

export function EventsAndBuzz() {
  return (
    <section className="py-14 px-6 md:px-10" style={{ background: "var(--navy)" }}>
      <SectionHeader title="Events & Campus Buzz" dark />
      <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col gap-3.5">
          {events.map((e, i) => (
            <div key={i} className="flex items-center gap-5 p-5 rounded-2xl cursor-pointer transition-all duration-300 hover:translate-x-1" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)" }}
              onMouseEnter={(el) => { el.currentTarget.style.background = "rgba(240,165,0,0.10)"; el.currentTarget.style.borderColor = "rgba(240,165,0,0.4)"; }}
              onMouseLeave={(el) => { el.currentTarget.style.background = "rgba(255,255,255,0.06)"; el.currentTarget.style.borderColor = "rgba(255,255,255,0.10)"; }}
            >
              <div className="rounded-xl flex flex-col items-center justify-center flex-shrink-0" style={{ background: "var(--gold)", minWidth: "52px", height: "56px" }}>
                <span className="leading-none text-2xl font-bold" style={{ fontFamily: "'Playfair Display',serif", color: "var(--navy)" }}>{e.day}</span>
                <span className="text-xs font-bold uppercase tracking-wide" style={{ color: "var(--navy)" }}>{e.month}</span>
              </div>
              <div>
                <p className="text-white font-semibold text-sm mb-1">{e.title}</p>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>{e.sub}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl p-6" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)" }}>
          <h3 className="text-white text-lg mb-5" style={{ fontFamily: "'Playfair Display',serif" }}>Campus Buzz</h3>
          {buzzItems.map((item, i) => (
            <div key={i} className="flex gap-3 py-3 cursor-pointer transition-colors duration-200" style={{ borderBottom: i < buzzItems.length - 1 ? "1px solid rgba(255,255,255,0.08)" : "none", color: "rgba(255,255,255,0.65)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--gold)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.65)")}
            >
              <span className="text-xs mt-1 flex-shrink-0" style={{ color: "var(--gold)" }}>▶</span>
              <p className="text-sm leading-relaxed">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Footer
const quickLinks = ["Alumni Directory", "Job Board", "Events Calendar", "Mentorship", "Donate"];

export function Footer() {
  return (
    <footer style={{ background: "#060f1e" }}>
      <div className="px-10 pt-12 pb-6">
        <div className="grid md:grid-cols-3 gap-10 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-md flex items-center justify-center font-bold text-sm" style={{ background: "var(--gold)", color: "var(--navy)" }}>G</div>
              <span className="text-white text-base" style={{ fontFamily: "'Playfair Display',serif" }}>GEC Patan Alumni</span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.4)" }}>Government Engineering College, Patan has been shaping engineers and leaders since 1991. Our alumni network spans 40+ countries.</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "var(--gold)" }}>Quick Links</p>
            {quickLinks.map((link) => (
              <a key={link} className="block text-xs mb-2 cursor-pointer transition-colors duration-200" style={{ color: "rgba(255,255,255,0.4)" }} onMouseEnter={(e) => (e.target.style.color = "white")} onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.4)")}>{link}</a>
            ))}
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "var(--gold)" }}>Contact</p>
            {["alumni@gecpatan.ac.in", "+91 27662 XXXXX", "Patan, Gujarat 384265"].map((info) => (
              <p key={info} className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>{info}</p>
            ))}
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 pt-5" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.28)" }}>© 2026 Government Engineering College, Patan. All rights reserved.</p>
          <div className="flex gap-2">
            {["AICTE Approved", "GTU Affiliated"].map((badge) => (
              <span key={badge} className="text-xs px-3 py-1 rounded-full" style={{ background: "rgba(240,165,0,0.12)", border: "1px solid rgba(240,165,0,0.3)", color: "var(--gold)" }}>{badge}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
