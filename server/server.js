require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());
app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/tasks", require("./routes/tasks"));
app.use((_req, res) => res.status(404).json({ error: "Route not found" }));
app.use((err, _req, res, _next) => { console.error(err); res.status(500).json({ error: "Internal server error" }); });
mongoose.connect(process.env.MONGO_URI)
  .then(() => { console.log("MongoDB connected"); app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`)); })
  .catch((err) => { console.error("MongoDB connection failed:", err.message); process.exit(1); });
