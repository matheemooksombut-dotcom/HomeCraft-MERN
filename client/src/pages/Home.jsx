import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, BadgeCheck, Box, Gauge, MousePointer2, WandSparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getRooms } from "../api";
import RoomCard from "../components/RoomCard";

const metrics = [
  { label: "Ready Designs", value: "36+" },
  { label: "Assets", value: "180" },
  { label: "Motion Layers", value: "S++" }
];

export default function Home() {
  const [rooms, setRooms] = useState([]);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 700], [0, 120]);
  const heroScale = useTransform(scrollY, [0, 700], [1, 1.12]);

  useEffect(() => {
    getRooms().then(setRooms);
  }, []);

  return (
    <div className="home-page">
      <section className="hero">
        <motion.img
          className="hero-bg"
          src="/images/hero-home.png"
          alt="Premium home interior"
          style={{ y: heroY, scale: heroScale }}
        />
        <div className="hero-overlay" />
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow"><WandSparkles size={16} /> MERN Interior Designer</p>
          <h1>HomeCraft Studio</h1>
          <p className="lead">
            เว็บออกแบบบ้านที่ให้เลือกห้องสำเร็จ ปรับ asset เฟอร์นิเจอร์ และบันทึกโปรเจกต์ผ่าน MongoDB ในประสบการณ์ full animation ระดับพรีเมียม
          </p>
          <div className="hero-actions">
            <a href="#designs" className="primary-btn">เริ่มเลือกห้อง <ArrowRight size={18} /></a>
            <Link to="/room/gallery-living" className="ghost-btn">เปิด Studio <MousePointer2 size={18} /></Link>
          </div>
        </motion.div>
        <motion.div className="hero-dashboard" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35, duration: 0.75 }}>
          {metrics.map((metric) => (
            <div key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </motion.div>
      </section>

      <section className="workflow-band">
        <motion.div className="workflow-item" whileHover={{ y: -5 }}>
          <BadgeCheck />
          <span>เลือก design ห้องสำเร็จ</span>
        </motion.div>
        <motion.div className="workflow-item" whileHover={{ y: -5 }}>
          <Box />
          <span>วาง asset ในห้อง</span>
        </motion.div>
        <motion.div className="workflow-item" whileHover={{ y: -5 }}>
          <Gauge />
          <span>บันทึกเข้า MongoDB</span>
        </motion.div>
      </section>

      <section className="design-section" id="designs">
        <div className="section-heading">
          <p className="eyebrow">Finished Room Designs</p>
          <h2>เลือกห้องสำเร็จ แล้วเข้าไปปรับแต่งต่อ</h2>
        </div>
        <div className="room-grid">
          {rooms.map((room, index) => (
            <RoomCard key={room.slug} room={room} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
}
