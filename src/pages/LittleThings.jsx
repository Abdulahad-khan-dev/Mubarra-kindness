import { motion } from "framer-motion";
import {
  Coffee,
  Smile,
  Heart,
  Sun,
  Flower2,
  Sparkles,
} from "lucide-react";
import "../styles/LittleThings.css";

function LittleThings() {
  const things = [
    {
      icon: <Smile />,
      title: "Your Smile",
      text: "The kind of smile that can change the mood of an entire room.",
    },
    {
      icon: <Coffee />,
      title: "The Small Gestures",
      text: "The little things you do without thinking are often the things I remember most.",
    },
    {
      icon: <Flower2 />,
      title: "Your Softness",
      text: "There is a beautiful gentleness in the way you care about people.",
    },
    {
      icon: <Sun />,
      title: "Your Warmth",
      text: "You have a way of making people feel like everything will be okay.",
    },
    {
      icon: <Heart />,
      title: "Your Heart",
      text: "You give love so naturally, and that is one of the rarest things about you.",
    },
    {
      icon: <Sparkles />,
      title: "Just You",
      text: "Maybe the greatest little thing is simply that you are you.",
    },
  ];

  return (
    <main className="little-page">
      <motion.div
        className="little-header"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <p>THE LITTLE THINGS</p>

        <h1>
          It's the little things
          <span>that mean the most.</span>
        </h1>

        <p className="little-intro">
          The things you probably don't even realise
          make you so incredibly special.
        </p>
      </motion.div>

      <section className="things-grid">
        {things.map((thing, index) => (
          <motion.div
            className="thing-card"
            key={thing.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -8 }}
          >
            <div className="thing-icon">
              {thing.icon}
            </div>

            <h2>{thing.title}</h2>
            <p>{thing.text}</p>
          </motion.div>
        ))}
      </section>
    </main>
  );
}

export default LittleThings;