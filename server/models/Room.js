import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    type: { type: String, required: true },
    style: { type: String, required: true },
    image: { type: String, required: true },
    heroTone: { type: String, default: "#1b2528" },
    area: Number,
    budget: String,
    rating: Number,
    summary: String,
    palette: [String],
    features: [String],
    layout: {
      width: Number,
      height: Number
    },
    placements: [
      {
        assetId: String,
        x: Number,
        y: Number,
        rotate: Number,
        scale: Number
      }
    ]
  },
  { timestamps: true }
);

export default mongoose.model("Room", roomSchema);
