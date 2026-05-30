require("dotenv").config();
const express   = require("express");
const cors      = require("cors");
const mongoose  = require("mongoose");

const authRoutes    = require("./routes/auth");
const adminRoutes   = require("./routes/admin");
const contentRoutes = require("./routes/content");

// 🔥 NEW
const alumniRoutes  = require("./routes/alumni");

const app = express();

// ── Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true,
}));

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// ── Routes
app.use("/api/auth",  authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api",       contentRoutes);

// 🔥 NEW ROUTE CONNECT
app.use("/api", alumniRoutes);

// ── Health check
app.get("/api/health", (_, res) =>
  res.json({ status: "ok", time: new Date().toISOString() })
);

// ── Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error",
  });
});

// ── Connect DB → start server
const PORT = parseInt(process.env.PORT, 10) || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    const server = app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

    server.on("error", (error) => {
      if (error.syscall !== "listen") throw error;
      if (error.code === "EADDRINUSE") {
        console.error(`❌ Port ${PORT} is already in use. Set a different PORT or stop the process using it.`);
        process.exit(1);
      }
      throw error;
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  });