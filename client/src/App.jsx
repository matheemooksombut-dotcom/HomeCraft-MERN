import { AnimatePresence, motion } from "framer-motion";
import { DraftingCompass, Sparkles } from "lucide-react";
import { Outlet, useLocation } from "react-router-dom";

export default function App() {
  const location = useLocation();

  return (
    <div className="app-shell">
      <nav className="topbar">
        <a className="brand" href="/">
          <span className="brand-mark"><DraftingCompass size={20} /></span>
          <span>HomeCraft Studio</span>
        </a>
        <div className="nav-pill">
          <Sparkles size={16} />
          <span>S++ Motion Interior Lab</span>
        </div>
      </nav>

      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -18, filter: "blur(8px)" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
    </div>
  );
}
