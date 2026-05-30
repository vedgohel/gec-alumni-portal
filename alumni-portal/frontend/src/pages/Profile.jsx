import { useState } from "react";
import Navbar from "../components/Navbar";
import { Footer } from "../components/HomeSection";
import { useAuth } from "../context/AuthContext";
import api from "../api";

const branches = ["Computer Engineering","Information Technology","Mechanical Engineering","Civil Engineering","Electrical Engineering","Electronics & Communication","Chemical Engineering"];

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [msg,     setMsg]     = useState("");
  const [form,    setForm]    = useState({
    firstName: user?.firstName || "",  lastName:  user?.lastName || "",
    phone:     user?.phone     || "",  batch:     user?.batch    || "",
    branch:    user?.branch    || "",  currentCompany:  user?.currentCompany  || "",
    currentPosition: user?.currentPosition || "", location: user?.location || "",
    linkedIn:  user?.linkedIn  || "",
  });

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.put("/auth/update-profile", form);
      updateUser(data.user);
      setMsg("✅ Profile updated!");
      setEditing(false);
    } catch (err) {
      setMsg("❌ " + (err.response?.data?.message || "Update failed."));
    }
    setLoading(false);
    setTimeout(() => setMsg(""), 3000);
  };

  const inputCls = "w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200";
  const inputStyle = (editable) => ({
    background: editable ? "white" : "#f8fafc",
    border: "1.5px solid",
    borderColor: editable ? "#e2e8f0" : "transparent",
    color: "var(--text)",
  });

  const Field = ({ label, name, type = "text", options, editable }) => (
    <div>
      <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wide" style={{ color: "var(--muted)" }}>{label}</label>
      {options && editable ? (
        <select name={name} value={form[name]} onChange={handleChange} className={inputCls} style={inputStyle(true)}>
          <option value="">Select…</option>
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input name={name} type={type} value={form[name]} onChange={handleChange} readOnly={!editable} className={inputCls} style={inputStyle(editable)} />
      )}
    </div>
  );

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 py-10">
        {/* Header card */}
        <div className="bg-white rounded-2xl p-8 mb-6 flex items-center gap-6" style={{ boxShadow: "0 2px 20px rgba(11,30,61,0.07)", border: "1px solid rgba(11,30,61,0.06)" }}>
          <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-bold flex-shrink-0" style={{ background: "linear-gradient(135deg,var(--navy),var(--navy2))", color: "var(--gold)", fontFamily: "Playfair Display,serif" }}>
            {user?.firstName?.[0]?.toUpperCase()}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl mb-1" style={{ fontFamily: "'Playfair Display',serif", color: "var(--navy)" }}>{user?.firstName} {user?.lastName}</h1>
            <p className="text-sm mb-2" style={{ color: "var(--muted)" }}>{user?.email}</p>
            <div className="flex gap-2 flex-wrap">
              <span className="text-xs px-2.5 py-0.5 rounded-full font-medium capitalize" style={{ background: "rgba(11,30,61,0.08)", color: "var(--navy)" }}>{user?.role}</span>
              {user?.isApproved && <span className="text-xs px-2.5 py-0.5 rounded-full font-medium" style={{ background: "#dcfce7", color: "#166534" }}>Approved</span>}
              {user?.batch && <span className="text-xs px-2.5 py-0.5 rounded-full" style={{ background: "rgba(240,165,0,0.15)", color: "#92400e" }}>Batch {user.batch}</span>}
            </div>
          </div>
          <button
            onClick={() => setEditing((v) => !v)}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 self-start"
            style={{ background: editing ? "#f0f4fa" : "var(--navy)", color: editing ? "var(--navy)" : "white", border: editing ? "1.5px solid rgba(11,30,61,0.12)" : "none" }}
          >
            {editing ? "Cancel" : "Edit Profile"}
          </button>
        </div>

        {msg && <div className="mb-4 px-4 py-3 rounded-xl text-sm" style={{ background: "rgba(11,30,61,0.06)", color: "var(--navy)" }}>{msg}</div>}

        {/* Form card */}
        <form onSubmit={handleSave}>
          <div className="bg-white rounded-2xl p-8" style={{ boxShadow: "0 2px 20px rgba(11,30,61,0.07)", border: "1px solid rgba(11,30,61,0.06)" }}>
            <h2 className="text-lg mb-6" style={{ fontFamily: "'Playfair Display',serif", color: "var(--navy)" }}>Personal Details</h2>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <Field label="First Name" name="firstName" editable={editing} />
              <Field label="Last Name"  name="lastName"  editable={editing} />
              <Field label="Phone"      name="phone"     editable={editing} />
              <Field label="Batch"      name="batch"     editable={editing} />
            </div>
            <Field label="Branch" name="branch" options={branches} editable={editing} />

            {user?.role === "alumni" && (
              <>
                <h2 className="text-lg mt-8 mb-6" style={{ fontFamily: "'Playfair Display',serif", color: "var(--navy)" }}>Professional Details</h2>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <Field label="Current Company"  name="currentCompany"  editable={editing} />
                  <Field label="Current Position" name="currentPosition" editable={editing} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Location" name="location" editable={editing} />
                  <Field label="LinkedIn" name="linkedIn" editable={editing} />
                </div>
              </>
            )}

            {editing && (
              <button type="submit" disabled={loading} className="mt-6 px-8 py-3 rounded-xl text-sm font-semibold transition-all duration-200" style={{ background: "var(--navy)", color: "white" }}>
                {loading ? "Saving…" : "Save Changes →"}
              </button>
            )}
          </div>
        </form>
      </div>
      <Footer />
    </div>
  );
}
