import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import morgan from "morgan";
import { connectDB } from "./config/db.js";
import assetsRouter from "./routes/assets.js";
import projectsRouter from "./routes/projects.js";
import roomsRouter from "./routes/rooms.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";

app.use(cors({ origin: [clientUrl, "http://127.0.0.1:5173"], credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "HomeCraft API" });
});

app.use("/api/rooms", roomsRouter);
app.use("/api/assets", assetsRouter);
app.use("/api/projects", projectsRouter);

connectDB()
  .then(() => {
    app.listen(port, () => console.log(`HomeCraft API running on ${port}`));
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  });
