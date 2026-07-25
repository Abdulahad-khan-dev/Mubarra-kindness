import { useEffect, useRef, useState } from "react";
import { Music, Pause, Play } from "lucide-react";

function MusicPlayer() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.loop = true;
    audio.volume = 0.45;

    const startMusic = () => {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    };

    document.addEventListener("click", startMusic, { once: true });

    return () => {
      document.removeEventListener("click", startMusic);
    };
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play();
      setPlaying(true);
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/music/love.mp3" />

      <button className="music-player" onClick={toggleMusic}>
        {playing ? <Pause size={18} /> : <Play size={18} />}
        <Music size={17} />
      </button>
    </>
  );
}

export default MusicPlayer;