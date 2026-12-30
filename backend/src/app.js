const express = require("express");
const cors = require("cors");

const healthRoutes = require("./routes/health.routes");
const anatomyRoutes = require("./routes/anatomy.routes");
const aiRoutes = require("./routes/ai.routes");
const studyRoutes = require("./routes/study.routes");
const authRoutes = require("./routes/auth.routes");
const dashboardRoutes = require("./routes/dashboard.routes");
const adminRoutes = require("./routes/admin.routes");

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
  })
);
app.use(express.json({ limit: "4mb" }));

app.use("/api/health", healthRoutes);
app.use("/api", anatomyRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/study", studyRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/admin", adminRoutes);

app.use((error, _request, response, _next) => {
  console.error("Unhandled API error:", error.message);
  response.status(500).json({ error: "Internal server error" });
});

module.exports = app;
