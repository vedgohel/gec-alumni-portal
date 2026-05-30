import { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

export default function Achievements() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  const getAvatar = (name) =>
    `https://api.dicebear.com/7.x/initials/svg?seed=${name}`;

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/alumni/achievers")
      .then((res) => setData(res.data.users || []))
      .catch(() => setData([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div className="py-20 text-center" style={{ color: "var(--muted)" }}>
        Loading achievements...
      </div>
    );

  if (!data.length)
    return (
      <div className="py-20 text-center" style={{ color: "var(--muted)" }}>
        No achievements found.
      </div>
    );

  return (
    <section className="py-16 px-6" style={{ background: "var(--bg)" }}>
      
      {/* Heading */}
      <div className="flex items-center gap-4 mb-10">
        <div className="flex-1 h-px" style={{ background: "linear-gradient(to right,#d0daf0,transparent)" }} />
        <h2 style={{ fontFamily: "'Playfair Display',serif", color: "var(--navy)" }}>
          Alumni Achievements
        </h2>
        <div className="flex-1 h-px" style={{ background: "linear-gradient(to left,#d0daf0,transparent)" }} />
      </div>

      {/* Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {data.map((a, i) => (
          <motion.div
            key={a._id}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelected(a)}
            className="rounded-2xl p-6 cursor-pointer"
            style={{
              background: "#fff",
              border: "1px solid rgba(11,30,61,0.06)",
              boxShadow: "0 2px 20px rgba(11,30,61,0.07)"
            }}
          >
            {/* Rank */}
            <div className="flex justify-between mb-4">
              <span
                className="text-xs px-3 py-1 rounded-full"
                style={{ background: "rgba(240,165,0,0.12)", color: "var(--gold)" }}
              >
                #{i + 1}
              </span>
            </div>

            {/* Avatar */}
            <div className="flex justify-center">
              <img
                src={a.avatar || getAvatar(a.firstName + a.lastName)}
                className="w-20 h-20 rounded-full"
              />
            </div>

            <h3
              className="text-center mt-4 font-semibold"
              style={{ color: "var(--navy)", fontFamily: "'Playfair Display',serif" }}
            >
              {a.firstName} {a.lastName}
            </h3>

            <p className="text-center text-xs" style={{ color: "var(--muted)" }}>
              {a.currentCompany}
            </p>

            <div className="mt-4 space-y-2">
              {(a.achievements || []).slice(0, 2).map((ach, idx) => (
                <div
                  key={idx}
                  className="text-xs px-3 py-2 rounded-lg"
                  style={{ background: "#f7f9fc", color: "var(--navy)" }}
                >
                  🏅 {ach.title}
                </div>
              ))}
            </div>

            <p className="text-center text-xs mt-3" style={{ color: "var(--gold)" }}>
              View Profile →
            </p>
          </motion.div>
        ))}
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center z-50"
            style={{ background: "rgba(11,30,61,0.4)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="w-[340px] h-[460px]"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <FlashCard data={selected} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* FLASHCARD (MATCHED UI) */
function FlashCard({ data }) {
  const [flip, setFlip] = useState(false);

  const getAvatar = (name) =>
    `https://api.dicebear.com/7.x/initials/svg?seed=${name}`;

  return (
    <div
      className="w-full h-full perspective cursor-pointer"
      onClick={() => setFlip(!flip)}
    >
      <motion.div
        animate={{ rotateY: flip ? 180 : 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full h-full rounded-2xl"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* FRONT */}
        <div
          className="absolute w-full h-full rounded-2xl p-6 flex flex-col items-center justify-center"
          style={{
            background: "#fff",
            border: "1px solid rgba(11,30,61,0.06)",
            boxShadow: "0 4px 30px rgba(11,30,61,0.12)",
            backfaceVisibility: "hidden"
          }}
        >
          <img
            src={data.avatar || getAvatar(data.firstName + data.lastName)}
            className="w-24 h-24 rounded-full mb-4"
          />

          <h2 style={{ color: "var(--navy)", fontFamily: "'Playfair Display',serif" }}>
            {data.firstName} {data.lastName}
          </h2>

          <p style={{ color: "var(--muted)" }}>
            {data.currentCompany}
          </p>

          <span
            className="mt-6 text-xs px-4 py-2 rounded-full"
            style={{ background: "rgba(240,165,0,0.12)", color: "var(--gold)" }}
          >
            Tap to View →
          </span>
        </div>

        {/* BACK */}
        <div
          className="absolute w-full h-full rounded-2xl p-6 flex flex-col justify-between"
          style={{
            background: "var(--navy)",
            color: "#fff",
            transform: "rotateY(180deg)",
            backfaceVisibility: "hidden"
          }}
        >
          <div>
            <h3 className="mb-3" style={{ fontFamily: "'Playfair Display',serif" }}>
              Achievements
            </h3>

            <div className="space-y-2 text-sm">
              {(data.achievements || []).map((ach, i) => (
                <div
                  key={i}
                  className="px-3 py-2 rounded-lg"
                  style={{ background: "rgba(255,255,255,0.1)" }}
                >
                  🏅 {ach.title}
                </div>
              ))}
            </div>
          </div>

          <span
            className="text-xs px-4 py-2 rounded-full text-center"
            style={{ background: "rgba(240,165,0,0.2)", color: "var(--gold)" }}
          >
            Tap to Flip Back
          </span>
        </div>
      </motion.div>
    </div>
  );
}