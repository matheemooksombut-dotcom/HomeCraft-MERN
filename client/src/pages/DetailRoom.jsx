import { motion } from "framer-motion";
import { ArrowLeft, ChevronDown, ChevronLeft, ChevronRight, Plus, RotateCcw, Save, Trash2, ZoomIn, ZoomOut } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getAssets, getRoom, saveProject } from "../api";
import { AssetIcon } from "../components/AssetShape";
import StudioCanvas from "../components/StudioCanvas";
import { categories as fallbackCategories } from "../data/studioData";

function createPlacement(assetId, count = 0) {
  return {
    id: `${assetId}-${Date.now()}-${count}`,
    assetId,
    x: 160 + (count % 4) * 72,
    y: 210 + (count % 3) * 44,
    rotate: 0,
    scale: 0.92
  };
}

export default function DetailRoom() {
  const { slug } = useParams();
  const [room, setRoom] = useState(null);
  const [assets, setAssets] = useState([]);
  const [placements, setPlacements] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [category, setCategory] = useState("All");
  const [saveState, setSaveState] = useState("idle");

  useEffect(() => {
    Promise.all([getRoom(slug), getAssets()]).then(([roomData, assetData]) => {
      setRoom(roomData);
      setAssets(assetData);
      setPlacements((roomData?.placements || []).map((placement, index) => ({ ...placement, id: `${placement.assetId}-${index}` })));
    });
  }, [slug]);

  const categories = useMemo(() => {
    const live = ["All", ...Array.from(new Set(assets.map((asset) => asset.category)))];
    return live.length > 1 ? live : fallbackCategories;
  }, [assets]);

  const filteredAssets = category === "All" ? assets : assets.filter((asset) => asset.category === category);
  const selected = placements.find((placement) => placement.id === selectedId);

  function addAsset(assetId) {
    const next = createPlacement(assetId, placements.length);
    setPlacements((current) => [...current, next]);
    setSelectedId(next.id);
  }

  function updateSelected(delta) {
    if (!selectedId) return;
    setPlacements((current) => current.map((placement) => (placement.id === selectedId ? { ...placement, ...delta(placement) } : placement)));
  }

  function removeSelected() {
    setPlacements((current) => current.filter((placement) => placement.id !== selectedId));
    setSelectedId(null);
  }

  async function handleSave() {
    if (!room) return;
    setSaveState("saving");
    try {
      await saveProject({
        name: `${room.title} Custom`,
        roomSlug: room.slug,
        clientName: "Studio Client",
        mood: room.style,
        placements: placements.map(({ assetId, x, y, rotate, scale }) => ({ assetId, x, y, rotate, scale }))
      });
      setSaveState("saved");
      setTimeout(() => setSaveState("idle"), 1600);
    } catch {
      setSaveState("error");
      setTimeout(() => setSaveState("idle"), 2200);
    }
  }

  if (!room) {
    return <div className="loading-screen">Loading Studio...</div>;
  }

  return (
    <div className="detail-page">
      <section className="detail-hero" style={{ "--tone": room.heroTone }}>
        <img src={room.image} alt={room.title} />
        <div className="detail-hero-overlay" />
        <div className="detail-copy">
          <Link to="/" className="back-link"><ArrowLeft size={17} /> Home</Link>
          <p className="eyebrow">{room.type} / {room.style}</p>
          <h1>{room.title}</h1>
          <p>{room.summary}</p>
          <div className="palette-row">
            {room.palette.map((color) => <span key={color} style={{ backgroundColor: color }} />)}
          </div>
        </div>
      </section>

      <section className="studio-layout">
        <aside className="asset-panel">
          <div className="panel-head">
            <div>
              <p className="eyebrow">Asset Library</p>
              <h2>อุปกรณ์แต่งบ้าน</h2>
            </div>
            <ChevronDown size={18} />
          </div>
          <div className="category-tabs">
            {categories.map((item) => (
              <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)} type="button">
                {item}
              </button>
            ))}
          </div>
          <div className="asset-list">
            {filteredAssets.map((asset) => (
              <motion.button key={asset.assetId} className="asset-row" whileTap={{ scale: 0.96 }} onClick={() => addAsset(asset.assetId)} type="button">
                <span className="asset-icon" style={{ color: asset.color }}><AssetIcon icon={asset.icon} /></span>
                <span>
                  <strong>{asset.name}</strong>
                  <small>{asset.material} / ฿{asset.price.toLocaleString()}</small>
                </span>
                <Plus size={17} />
              </motion.button>
            ))}
          </div>
        </aside>

        <div className="studio-main">
          <div className="studio-toolbar">
            <div>
              <p className="eyebrow">Live DetailRoom</p>
              <h2>{placements.length} placed assets</h2>
            </div>
            <div className="tool-buttons">
              <button type="button" title="Move left" onClick={() => updateSelected((p) => ({ x: p.x - 24 }))}><ChevronLeft /></button>
              <button type="button" title="Move right" onClick={() => updateSelected((p) => ({ x: p.x + 24 }))}><ChevronRight /></button>
              <button type="button" title="Rotate" onClick={() => updateSelected((p) => ({ rotate: p.rotate + 12 }))}><RotateCcw /></button>
              <button type="button" title="Zoom in" onClick={() => updateSelected((p) => ({ scale: Math.min(p.scale + 0.08, 1.6) }))}><ZoomIn /></button>
              <button type="button" title="Zoom out" onClick={() => updateSelected((p) => ({ scale: Math.max(p.scale - 0.08, 0.45) }))}><ZoomOut /></button>
              <button type="button" title="Delete" onClick={removeSelected}><Trash2 /></button>
              <button className="save-btn" type="button" onClick={handleSave}><Save />{saveState === "saving" ? "Saving" : saveState === "saved" ? "Saved" : saveState === "error" ? "Mongo off" : "Save"}</button>
            </div>
          </div>
          <StudioCanvas assets={assets} placements={placements} selectedId={selectedId} setSelectedId={setSelectedId} room={room} />
        </div>
      </section>
    </div>
  );
}
