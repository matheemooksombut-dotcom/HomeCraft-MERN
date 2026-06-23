import { assets, rooms } from "./data/studioData";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, fallback) {
  try {
    const response = await fetch(`${API_URL}${path}`);
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.warn(`Using local fallback for ${path}:`, error.message);
    return fallback;
  }
}

export const getRooms = () => request("/rooms", rooms);
export const getRoom = (slug) => request(`/rooms/${slug}`, rooms.find((room) => room.slug === slug));
export const getAssets = () => request("/assets", assets);

export async function saveProject(payload) {
  const response = await fetch(`${API_URL}/projects`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) throw new Error("Cannot save project");
  return response.json();
}
