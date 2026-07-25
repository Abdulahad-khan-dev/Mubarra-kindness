import { motion } from "framer-motion";
import { Camera, Heart } from "lucide-react";
import "../styles/Memories.css";

function Memories() {
  const memories = [
    {
      number: "01",
      title: "The Little Moments",
      text: "Sometimes the smallest moments become the memories we keep closest to our hearts.",
    },
    {
      number: "02",
      title: "The Smiles",
      text: "Your smile has a strange little magic. It makes ordinary moments feel special.",
    },
    {
      number: "03",
      title: "The Quiet Times",
      text: "Even silence feels beautiful when it is shared with someone who feels like home.",
    },
    {
      number: "04",
      title: "The Unforgettable Days",
      text: "Some days pass. Some moments stay forever. You have given me many of those.",
    },
  ];

  return (
    <main className="memories-page">
      <motion.header
        className="memories-header"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Camera size={30} />
        <p>MEMORIES WE KEEP</p>
        <h1>
          Moments that
          <span>live forever.</span>
        </h1>
      </motion.header>

      <section className="memory-grid">
        {memories.map((memory, index) => (
          <motion.article
            className="memory-card"
            key={memory.number}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12 }}
          >
            <span>{memory.number}</span>

            <div className="memory-heart">
              <Heart size={24} fill="currentColor" />
            </div>

            <h2>{memory.title}</h2>
            <p>{memory.text}</p>
          </motion.article>
        ))}
      </section>
    </main>
  );
}

export default Memories;