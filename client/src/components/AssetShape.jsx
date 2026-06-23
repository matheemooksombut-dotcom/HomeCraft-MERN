import { Armchair, BedDouble, Lamp, LampCeiling, PanelTop, Rows3, Scan, Sofa, Sprout, Table2 } from "lucide-react";

const icons = { Armchair, BedDouble, Lamp, LampCeiling, PanelTop, Rows3, Scan, Sofa, Sprout, Table2 };

export function AssetIcon({ icon, size = 20 }) {
  const Icon = icons[icon] || Table2;
  return <Icon size={size} strokeWidth={1.8} />;
}

export default function AssetShape({ asset, selected, onSelect, style }) {
  return (
    <button
      className={`asset-shape asset-${asset.shape} ${selected ? "is-selected" : ""}`}
      style={{ "--asset": asset.color, ...style }}
      onClick={onSelect}
      title={asset.name}
      type="button"
    >
      <AssetIcon icon={asset.icon} size={22} />
    </button>
  );
}
