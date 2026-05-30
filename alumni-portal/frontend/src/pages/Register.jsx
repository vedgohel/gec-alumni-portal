import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const branches = [
  "Computer Engineering",
  "Information Technology",
  "Mechanical Engineering",
  "Civil Engineering",
  "Electrical Engineering",
  "Electronics & Communication",
  "Chemical Engineering"
];

const Field = ({ label, name, type = "text", placeholder, options, value, onChange }) => (
  <div>
    <label
      className="block text-xs font-semibold mb-1.5 uppercase tracking-wide"
      style={{ color: "var(--navy)" }}
    >
      {label}
    </label>

    {options ? (
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-full px-4 py-3 rounded-xl text-sm outline-none"
        style={{
          background: "white",
          border: "1.5px solid #e2e8f0"
        }}
      >
        <option value="">Select {label}</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    ) : (
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-xl text-sm outline-none"
        style={{
          background: "white",
          border: "1.5px solid #e2e8f0"
        }}
      />
    )}
  </div>
);

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ FIXED ROLE
  const role = "alumni";

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    batch: "",
    branch: "",
    rollNumber: "",
    currentCompany: "",
    currentPosition: "",
    location: "",
  });

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const user = await register({ ...form, role });

      if (!user.isApproved) {
        navigate("/pending-approval");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6"
      style={{ background: "var(--bg)" }}>

      <div className="w-full max-w-xl">

        {/* HEADER */}
        <div className="text-center mb-8">

          <h1 className="text-3xl mb-2"
            style={{
              fontFamily: "'Playfair Display',serif",
              color: "var(--navy)"
            }}>
            Alumni Registration
          </h1>

          <p className="text-sm" style={{ color: "var(--muted)" }}>
            Join GEC Patan Alumni Network
          </p>

          <p className="text-xs mt-2 text-red-500">
            ⚠️ Only Alumni registration is allowed
          </p>

        </div>

        {/* FORM */}
        <div
          className="bg-white rounded-2xl p-8"
          style={{
            boxShadow: "0 10px 40px rgba(11,30,61,0.12)",
            border: "1px solid rgba(11,30,61,0.06)"
          }}
        >
          {error && (
            <div className="mb-4 px-4 py-3 rounded-lg text-sm text-red-600 bg-red-50 border border-red-200">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            <div className="grid grid-cols-2 gap-4">
              <Field label="First Name" name="firstName" value={form.firstName} onChange={handleChange} />
              <Field label="Last Name" name="lastName" value={form.lastName} onChange={handleChange} />
            </div>

            <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} />
            <Field label="Password" name="password" type="password" value={form.password} onChange={handleChange} />
            <Field label="Confirm Password" name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} />

            <p className="text-xs font-bold uppercase text-yellow-500 mt-2">
              Academic Info
            </p>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Batch" name="batch" value={form.batch} onChange={handleChange} />
              <Field label="Roll Number" name="rollNumber" value={form.rollNumber} onChange={handleChange} />
            </div>

            <Field label="Branch" name="branch" options={branches} value={form.branch} onChange={handleChange} />

            <p className="text-xs font-bold uppercase text-yellow-500 mt-2">
              Professional Info
            </p>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Company" name="currentCompany" value={form.currentCompany} onChange={handleChange} />
              <Field label="Position" name="currentPosition" value={form.currentPosition} onChange={handleChange} />
            </div>

            <Field label="Location" name="location" value={form.location} onChange={handleChange} />

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl text-white font-semibold"
              style={{
                background: "linear-gradient(135deg,var(--navy),#1e3a8a)"
              }}
            >
              {loading ? "Creating account..." : "Join Alumni Network →"}
            </button>
          </form>

          <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>
            Already have account?{" "}
            <Link to="/login" style={{ color: "var(--navy)" }}>
              Sign in →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}