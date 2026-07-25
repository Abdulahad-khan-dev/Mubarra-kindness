import { motion } from "framer-motion";
import { Heart, Feather, Sparkles } from "lucide-react";
import "../styles/Letter.css";

function Letter() {
  return (
    <main className="letter-page">
      <div className="letter-petal petal-1">♡</div>
      <div className="letter-petal petal-2">✦</div>
      <div className="letter-petal petal-3">♡</div>

      <motion.div
        className="letter-container"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <div className="letter-top">
          <Feather size={22} />
          <span>A LETTER FOR YOU</span>
          <Feather size={22} />
        </div>

        <h1>
          Dear Mubarra,
          <Heart fill="currentColor" />
        </h1>

        <div className="letter-content">
          <p>
            Kabhi kabhi kuch log hamari zindagi mein
            sirf is liye nahi aate ke woh hamare saath
            waqt guzaren...
          </p>

          <p>
            Balkay woh is liye aate hain ke woh hamari
            duniya ko thora sa behtar bana dein.
          </p>

          <p>
            Tum bhi meri zindagi mein bilkul aisi hi
            roshni ban kar aayi ho.
          </p>

          <p>
            Tumhari kindness, tumhara care karna,
            tumhari choti choti baatein...
            yeh sab mere liye bohat special hain.
          </p>

          <p>
            Shayad tumhein khud nahi pata ke tum
            kitni achi ho. Lekin main chahta hoon
            ke tum hamesha yaad rakho...
          </p>

          <p className="highlight">
            Tumhara dil bohat khoobsurat hai. ❤️
          </p>

          <p>
            Aur duniya ko tum jaise logon ki zaroorat hai.
          </p>

          <p>
            Thank you for being you.
            Bas aisi hi rehna...
            soft, kind, beautiful and wonderfully you.
          </p>
        </div>

        <div className="letter-sign">
          <span>With all my heart,</span>
          <strong>Ahad ❤️</strong>
          <Sparkles size={18} />
        </div>
      </motion.div>
    </main>
  );
}

export default Letter;