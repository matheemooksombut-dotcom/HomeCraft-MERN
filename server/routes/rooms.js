import express from "express";
import Room from "../models/Room.js";

const router = express.Router();

router.get("/", async (_req, res) => {
  const rooms = await Room.find().sort({ rating: -1, title: 1 });
  res.json(rooms);
});

router.get("/:slug", async (req, res) => {
  const room = await Room.findOne({ slug: req.params.slug });
  if (!room) return res.status(404).json({ message: "Room not found" });
  res.json(room);
});

export default router;
