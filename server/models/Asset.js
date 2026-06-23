import mongoose from "mongoose";

const assetSchema = new mongoose.Schema(
  {
    assetId: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    category: { type: String, required: true },
    icon: { type: String, required: true },
    color: { type: String, required: true },
    material: String,
    price: Number,
    size: String,
    shape: { type: String, enum: ["sofa", "table", "plant", "light", "rug", "shelf", "bed", "chair"], default: "table" }
  },
  { timestamps: true }
);

export default mongoose.model("Asset", assetSchema);
