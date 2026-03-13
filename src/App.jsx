import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect } from "react"; // BUG-02: Unused import — 'useEffect' is imported but never used in this file
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Characters from "./pages/Characters";
import Spells from "./pages/Spells";
import Houses from "./pages/Houses";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#021516]">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/characters" element={<Characters />} />
          <Route path="/spells" element={<Spells />} />
          <Route path="/houses" element={<Houses />} />
        </Routes>
      </div>
      </div> {/* BUG-03: Extra closing </div> tag — syntax error, unmatched JSX element */}
    </Router>
  );
}

export default App;
