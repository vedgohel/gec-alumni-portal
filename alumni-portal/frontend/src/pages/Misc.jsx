import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export function PendingApproval() {
  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      <Navbar />
      <div className="flex flex-col items-center justify-center py-32 px-6 text-center">
        <div className="text-6xl mb-6">⏳</div>
        <h1 className="text-3xl mb-3" style={{ fontFamily: "'Playfair Display',serif", color: "var(--navy)" }}>Approval Pending</h1>
        <p className="text-sm mb-6 max-w-md leading-relaxed" style={{ color: "var(--muted)" }}>
          Your alumni account has been created and is awaiting admin approval. You'll have full access once approved. This usually takes 1–2 business days.
        </p>
        <Link to="/" className="px-6 py-3 rounded-xl text-sm font-semibold no-underline" style={{ background: "var(--navy)", color: "white" }}>
          Return Home →
        </Link>
      </div>
    </div>
  );
}

export function NotFound() {
  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      <Navbar />
      <div className="flex flex-col items-center justify-center py-32 px-6 text-center">
        <div className="text-8xl font-bold mb-4" style={{ fontFamily: "'Playfair Display',serif", color: "rgba(11,30,61,0.08)" }}>404</div>
        <h1 className="text-3xl mb-3" style={{ fontFamily: "'Playfair Display',serif", color: "var(--navy)" }}>Page Not Found</h1>
        <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>The page you're looking for doesn't exist.</p>
        <Link to="/" className="px-6 py-3 rounded-xl text-sm font-semibold no-underline" style={{ background: "var(--navy)", color: "white" }}>Go Home →</Link>
      </div>
    </div>
  );
}
