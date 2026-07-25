import { motion } from "framer-motion";
import { Heart, Sparkles, Star } from "lucide-react";
import "../styles/Soul.css";

function Soul() {
  const qualities = [
    {
      icon: "♡",
      title: "A Gentle Heart",
      text: "You have a way of making people feel safe, heard, and cared for.",
    },
    {
      icon: "✦",
      title: "Quiet Kindness",
      text: "You do beautiful things without needing applause or recognition.",
    },
    {
      icon: "∞",
      title: "A Beautiful Soul",
      text: "There is something rare about the warmth and goodness you carry within.",
    },
  ];

  return (
    <main className="soul-page">
      <div className="soul-orb orb-1"></div>
      <div className="soul-orb orb-2"></div>

      <motion.section
        className="soul-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <span className="section-label">
          <Sparkles size={16} />
          HER SOUL
          <Sparkles size={16} />
        </span>

        <h1>
          Beauty is not just
          <span>what you see.</span>
        </h1>

        <p>
          It's the way someone makes you feel.
          And your soul has always made the world
          around you feel a little warmer.
        </p>

        <Heart className="soul-heart" fill="currentColor" />
      </motion.section>

      <section className="qualities">
        {qualities.map((item, index) => (
          <motion.div
            className="quality-card"
            key={item.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
          >
            <div className="quality-icon">{item.icon}</div>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </motion.div>
        ))}
      </section>

      <motion.div
        className="soul-quote"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <Star size={20} />
        <p>
          "The most beautiful thing about you
          is the kindness you give when nobody is watching."
        </p>
        <Star size={20} />
      </motion.div>
    </main>
  );
}

export default Soul;