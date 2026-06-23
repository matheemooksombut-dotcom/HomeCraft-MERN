import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import Asset from "../models/Asset.js";
import Room from "../models/Room.js";
import { assets, rooms } from "./seedData.js";

dotenv.config();

async function seed() {
  await connectDB();
  await Promise.all([Room.deleteMany({}), Asset.deleteMany({})]);
  await Room.insertMany(rooms);
  await Asset.insertMany(assets);
  console.log(`Seeded ${rooms.length} rooms and ${assets.length} assets`);
  await mongoose.disconnect();
}

seed().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
