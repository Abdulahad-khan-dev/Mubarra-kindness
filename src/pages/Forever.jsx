import { motion } from "framer-motion";
import { Heart, InfinityIcon, Sparkles } from "lucide-react";
import "../styles/Forever.css";

function Forever() {
  return (
    <main className="forever-page">
      <div className="forever-hearts">
        <span>♡</span>
        <span>♥</span>
        <span>♡</span>
        <span>♥</span>
        <span>♡</span>
      </div>

      <motion.div
        className="forever-content"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="forever-icon"
          animate={{
            scale: [1, 1.15, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
        >
          <Heart fill="currentColor" size={55} />
        </motion.div>

        <p className="forever-label">
          AND IF YOU EVER FORGET...
        </p>

        <h1>
          Your kindness
          <span>will always matter.</span>
        </h1>

        <div className="infinity">
          <InfinityIcon size={65} />
        </div>

        <p className="forever-text">
          In a world that can sometimes feel cold,
          never forget how much warmth you bring
          simply by being yourself.
        </p>

        <div className="forever-divider">
          <Sparkles />
          <Heart fill="currentColor" size={18} />
          <Sparkles />
        </div>

        <p className="forever-final">
          Keep your beautiful heart.
          <br />
          Keep your beautiful soul.
          <br />
          And keep being you.
        </p>

        <p className="forever-love">
          Forever & Always ❤️
        </p>
      </motion.div>
    </main>
  );
}

export default Forever;