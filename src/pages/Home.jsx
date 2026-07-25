import { motion } from "framer-motion";
import { Heart, ArrowDown, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  return (
    <main className="home-page">
      <div className="home-glow glow-1"></div>
      <div className="home-glow glow-2"></div>

      <div className="floating-heart">♡</div>
      <div className="floating-heart heart-2">♥</div>
      <div className="floating-heart heart-3">♡</div>
      <div className="floating-heart heart-4">♥</div>

      <motion.div
        className="home-content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="home-icon"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <Heart fill="currentColor" size={42} />
        </motion.div>

        <p className="eyebrow">
          A LITTLE TRIBUTE TO
        </p>

        <h1>
          Mubarra's
          <span>Kindness</span>
        </h1>

        <p className="home-text">
          Some people make the world beautiful simply by
          being themselves. You are one of those rare souls.
        </p>

        <div className="home-divider">
          <span></span>
          <Sparkles size={18} />
          <span></span>
        </div>

        <p className="home-subtext">
          This little place exists to celebrate the beautiful
          heart you carry.
        </p>

        <Link to="/soul" className="premium-btn">
          Discover Her Soul
          <ArrowDown size={18} />
        </Link>
      </motion.div>
    </main>
  );
}

export default Home;