import express from "express";
import Asset from "../models/Asset.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const filter = req.query.category ? { category: req.query.category } : {};
  const assets = await Asset.find(filter).sort({ category: 1, name: 1 });
  res.json(assets);
});

export default router;
