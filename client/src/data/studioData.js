export const rooms = [
  {
    slug: "japandi-suite",
    title: "Japandi Master Suite",
    type: "Bedroom",
    style: "Japandi",
    image: "/images/bedroom-japandi.png",
    heroTone: "#72634f",
    area: 28,
    budget: "฿420K",
    rating: 4.98,
    summary: "ห้องนอนสำเร็จที่เน้นความนิ่ง โปร่ง และงานไม้ธรรมชาติ พร้อมเลเยอร์ผ้าที่ทำให้ห้องดูแพงแบบไม่ต้องตะโกน",
    palette: ["#d8c7aa", "#f3efe6", "#8ea291", "#222526"],
    features: ["เตียง platform", "ผนัง oak panel", "reading nook", "linen styling"],
    layout: { width: 820, height: 520 },
    placements: [
      { assetId: "bed-oak", x: 165, y: 230, rotate: 0, scale: 1.08 },
      { assetId: "paper-lamp", x: 570, y: 84, rotate: 0, scale: 0.82 },
      { assetId: "linen-rug", x: 335, y: 375, rotate: -2, scale: 1.1 },
      { assetId: "olive-plant", x: 640, y: 285, rotate: 0, scale: 0.75 }
    ]
  },
  {
    slug: "gallery-living",
    title: "Gallery Living Room",
    type: "Living",
    style: "Warm Modern",
    image: "/images/living-premium.png",
    heroTone: "#35443c",
    area: 36,
    budget: "฿610K",
    rating: 4.96,
    summary: "living room สำหรับบ้านครอบครัวที่ต้องการพื้นที่นั่งเล่นจริง แต่ยังดูเหมือน showroom ทุกครั้งที่เปิดไฟ",
    palette: ["#f0eadf", "#665749", "#3a4a40", "#b69b72"],
    features: ["media wall", "modular sofa", "display shelves", "soft-zone rug"],
    layout: { width: 820, height: 520 },
    placements: [
      { assetId: "modular-sofa", x: 118, y: 265, rotate: 0, scale: 1.08 },
      { assetId: "stone-table", x: 365, y: 322, rotate: 0, scale: 0.9 },
      { assetId: "gallery-shelf", x: 612, y: 145, rotate: 0, scale: 0.95 },
      { assetId: "brass-light", x: 488, y: 92, rotate: 0, scale: 0.78 }
    ]
  },
  {
    slug: "atelier-kitchen",
    title: "Atelier Kitchen Dining",
    type: "Kitchen",
    style: "Modern Organic",
    image: "/images/kitchen-modern.png",
    heroTone: "#5d4b41",
    area: 32,
    budget: "฿790K",
    rating: 4.94,
    summary: "ชุดครัวและ dining สำเร็จที่บาลานซ์งานหิน ไม้ และไฟ pendant ให้เหมาะกับทั้งทำอาหารและรับแขก",
    palette: ["#f7f1e8", "#6f503f", "#24282a", "#c78962"],
    features: ["island counter", "stone backsplash", "dining set", "pendant light"],
    layout: { width: 820, height: 520 },
    placements: [
      { assetId: "marble-island", x: 180, y: 265, rotate: 0, scale: 0.98 },
      { assetId: "walnut-chair", x: 560, y: 330, rotate: -5, scale: 0.85 },
      { assetId: "brass-light", x: 405, y: 82, rotate: 0, scale: 0.82 },
      { assetId: "olive-plant", x: 705, y: 286, rotate: 0, scale: 0.68 }
    ]
  }
];

export const assets = [
  { assetId: "modular-sofa", name: "Cloud Modular Sofa", category: "Seating", icon: "Sofa", color: "#d6c7b7", material: "boucle fabric", price: 86000, size: "320 x 110 cm", shape: "sofa" },
  { assetId: "walnut-chair", name: "Walnut Curve Chair", category: "Seating", icon: "Armchair", color: "#855d3c", material: "walnut + leather", price: 18500, size: "68 x 72 cm", shape: "chair" },
  { assetId: "bed-oak", name: "Low Oak Platform Bed", category: "Bedroom", icon: "BedDouble", color: "#b99064", material: "solid oak", price: 72000, size: "200 x 220 cm", shape: "bed" },
  { assetId: "stone-table", name: "Travertine Table", category: "Tables", icon: "Table2", color: "#d4c1a4", material: "travertine", price: 42000, size: "120 x 70 cm", shape: "table" },
  { assetId: "marble-island", name: "Marble Island", category: "Kitchen", icon: "PanelTop", color: "#ece5dc", material: "white stone", price: 148000, size: "260 x 95 cm", shape: "table" },
  { assetId: "olive-plant", name: "Indoor Olive Tree", category: "Decor", icon: "Sprout", color: "#738767", material: "ceramic pot", price: 9500, size: "170 cm", shape: "plant" },
  { assetId: "brass-light", name: "Brass Halo Pendant", category: "Lighting", icon: "LampCeiling", color: "#c7a86b", material: "brushed brass", price: 33000, size: "75 cm", shape: "light" },
  { assetId: "paper-lamp", name: "Washi Pendant", category: "Lighting", icon: "Lamp", color: "#f2ead9", material: "rice paper", price: 15500, size: "50 cm", shape: "light" },
  { assetId: "linen-rug", name: "Linen Wool Rug", category: "Textile", icon: "Scan", color: "#d9cdbb", material: "wool + linen", price: 29000, size: "240 x 300 cm", shape: "rug" },
  { assetId: "gallery-shelf", name: "Slim Display Shelf", category: "Storage", icon: "Rows3", color: "#59483a", material: "smoked oak", price: 38500, size: "180 x 35 cm", shape: "shelf" }
];

export const categories = ["All", ...Array.from(new Set(assets.map((asset) => asset.category)))];
