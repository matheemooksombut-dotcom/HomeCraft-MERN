import { AnimatePresence, motion } from "framer-motion";
import AssetShape from "./AssetShape";

export default function StudioCanvas({ assets, placements, selectedId, setSelectedId, room }) {
  const assetById = Object.fromEntries(assets.map((asset) => [asset.assetId, asset]));

  return (
    <div className="canvas-shell">
      <div className="canvas-stage" style={{ backgroundColor: room.heroTone }}>
        <div className="floor-grid" />
        <motion.div
          className="room-perspective"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
        >
          <div className="back-wall" />
          <div className="side-wall" />
          <div className="floor-plane" />
          <AnimatePresence>
            {placements.map((placement) => {
              const asset = assetById[placement.assetId];
              if (!asset) return null;

              return (
                <motion.div
                  key={placement.id}
                  className="placed-asset"
                  initial={{ opacity: 0, scale: 0.45, y: 24 }}
                  animate={{
                    opacity: 1,
                    scale: placement.scale,
                    x: placement.x,
                    y: placement.y,
                    rotate: placement.rotate
                  }}
                  exit={{ opacity: 0, scale: 0.35 }}
                  transition={{ type: "spring", stiffness: 190, damping: 20 }}
                >
                  <AssetShape
                    asset={asset}
                    selected={selectedId === placement.id}
                    onSelect={() => setSelectedId(placement.id)}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
