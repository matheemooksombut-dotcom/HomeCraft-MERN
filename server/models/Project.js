import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    roomSlug: { type: String, required: true },
    clientName: String,
    mood: String,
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

export default mongoose.model("Project", projectSchema);
