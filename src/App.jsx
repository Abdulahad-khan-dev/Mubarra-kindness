import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import MusicPlayer from "./components/MusicPlayer";

import Home from "./pages/Home";
import Soul from "./pages/Soul";
import Memories from "./pages/Memories";
import LittleThings from "./pages/LittleThings";
import Letter from "./pages/Letter";
import Forever from "./pages/Forever";

import "./styles/index.css";

function App() {
  return (
    <BrowserRouter>
      <MusicPlayer />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/soul" element={<Soul />} />
        <Route path="/memories" element={<Memories />} />
        <Route path="/little-things" element={<LittleThings />} />
        <Route path="/letter" element={<Letter />} />
        <Route path="/forever" element={<Forever />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;