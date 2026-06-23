import { motion } from "framer-motion";
import { ArrowUpRight, Layers3, Star } from "lucide-react";
import { Link } from "react-router-dom";

export default function RoomCard({ room, index }) {
  return (
    <motion.article
      className="room-card"
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: index * 0.08, duration: 0.55 }}
      whileHover={{ y: -10, rotateX: 2, rotateY: -2 }}
    >
      <Link to={`/room/${room.slug}`} className="room-link">
        <div className="room-image-wrap">
          <img src={room.image} alt={room.title} />
          <span className="room-type"><Layers3 size={14} />{room.type}</span>
        </div>
        <div className="room-info">
          <div>
            <p className="eyebrow">{room.style}</p>
            <h3>{room.title}</h3>
          </div>
          <span className="arrow-badge"><ArrowUpRight size={18} /></span>
        </div>
        <p>{room.summary}</p>
        <div className="room-meta">
          <span>{room.area} sqm</span>
          <span>{room.budget}</span>
          <span><Star size={14} fill="currentColor" /> {room.rating}</span>
        </div>
      </Link>
    </motion.article>
  );
}
