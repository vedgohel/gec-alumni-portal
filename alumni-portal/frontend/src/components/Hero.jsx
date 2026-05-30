import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1400&q=80",
    badge: "Welcome to GEC Patan",
    title: "Connect, Grow\n& Contribute",
    subtitle: "Where 8,500+ alumni come together to build futures, share opportunities, and give back to the community.",
    primary: { label: "Join the Network", to: "/register" },
    secondary: "Explore Alumni",
  },
  {
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1400&q=80",
    badge: "Annual Event",
    title: "Alumni Meet\n2026",
    subtitle: "Join us for an unforgettable reunion this June. Reconnect with batchmates, hear inspiring stories, and celebrate our legacy.",
    primary: { label: "Register Now", to: "/register" },
    secondary: "Learn More",
  },
  {
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1400&q=80",
    badge: "Mentorship Program",
    title: "Shape the\nNext Generation",
    subtitle: "Senior alumni guiding students through career choices, industry insights, and personal growth journeys.",
    primary: { label: "Become a Mentor", to: "/register" },
    secondary: "Find a Mentor",
  },
];

export default function Hero() {
  const navigate = useNavigate();
  const [cur,     setCur]     = useState(0);
  const [animKey, setAnimKey] = useState(0);

  const goTo = useCallback((n) => {
    setCur((n + slides.length) % slides.length);
    setAnimKey((k) => k + 1);
  }, []);

  useEffect(() => {
    const t = setInterval(() => goTo(cur + 1), 5000);
    return () => clearInterval(t);
  }, [cur, goTo]);

  const slide = slides[cur];

  return (
    <section className="relative overflow-hidden" style={{ height: "480px" }}>
      {/* Slide backgrounds */}
      {slides.map((s, i) => (
        <div
          key={i}
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
          style={{ backgroundImage: `url('${s.image}')`, opacity: i === cur ? 1 : 0 }}
        />
      ))}

      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, rgba(11,30,61,0.88) 0%, rgba(22,54,111,0.6) 100%)" }}
      />

      {/* Content — re-mounts on slide change to replay animations */}
      <div key={animKey} className="relative h-full flex flex-col justify-center px-10 md:px-16 max-w-2xl">
        <div
          className="anim-0 inline-block text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5 w-fit"
          style={{ background: "rgba(240,165,0,0.15)", border: "1px solid var(--gold)", color: "var(--gold)" }}
        >
          {slide.badge}
        </div>

        <h1
          className="anim-1 text-white text-4xl md:text-5xl leading-tight mb-4"
          style={{ fontFamily: "'Playfair Display', serif", whiteSpace: "pre-line" }}
        >
          {slide.title}
        </h1>

        <p className="anim-2 text-sm md:text-base leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.75)" }}>
          {slide.subtitle}
        </p>

        <div className="anim-3 flex gap-3">
          <button
            onClick={() => navigate(slide.primary.to)}
            className="px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
            style={{ background: "var(--gold)", color: "var(--navy)", boxShadow: "0 4px 16px rgba(240,165,0,0.35)" }}
          >
            {slide.primary.label}
          </button>
          <button
            className="px-6 py-3 rounded-lg text-sm font-medium text-white transition-all duration-200 hover:bg-white/10"
            style={{ border: "1.5px solid rgba(255,255,255,0.4)" }}
          >
            {slide.secondary}
          </button>
        </div>
      </div>

      {/* Arrows */}
      {["←", "→"].map((arrow, i) => (
        <button
          key={arrow}
          onClick={() => goTo(cur + (i === 0 ? -1 : 1))}
          className={`absolute ${i === 0 ? "left-4" : "right-4"} top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-white text-lg transition-all duration-200 z-10 hover:scale-110`}
          style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(4px)" }}
        >
          {arrow}
        </button>
      ))}

      {/* Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === cur ? "24px" : "8px",
              height: "8px",
              background: i === cur ? "var(--gold)" : "rgba(255,255,255,0.35)",
            }}
          />
        ))}
      </div>
    </section>
  );
}
