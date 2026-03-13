import { useState, useEffect, useCallback } from "react"; // BUG-10: 'useCallback' is imported but never used — unused import lint warning
import { Users, LayoutGrid, GraduationCap, BookOpen, Loader2 } from "lucide-react";
import CharacterCard from "../components/CharacterCard";

const filters = [
  { key: "all", label: "All", icon: LayoutGrid },
  { key: "students", label: "Students", icon: GraduationCap },
  { key: "staff", label: "Staff", icon: BookOpen },
];

export default function Characters() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  
  const filteredCharacters = characters.filter((char) => {
    if (filter === "all") return true;
    if (filter === "students") return char.hogwartsStudent;
    if (filter === "staff") return char.hogwartsStaff;
    return true;
  });

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] gap-5">
        <Loader2
          size={42}
          className="text-amber-500 animate-spin"
          strokeWidth={1.5}
        />
        <p
          className="text-amber-400/70 text-sm tracking-widest uppercase"
          style={{ fontFamily: "'Cinzel', serif" }}
        >
          Summoning the Wizards...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Page header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
            <Users size={20} className="text-amber-400" strokeWidth={1.5} />
          </div>
          <p
            className="text-xs uppercase tracking-[0.25em] text-amber-600/60"
            style={{ fontFamily: "'Cinzel', serif" }}
            >
            Wizarding Registry
          </p>
        </div>
        <h1
          className="text-4xl md:text-5xl font-bold gold-text mb-3"
          style={{ fontFamily: "'Cinzel', serif" }}
          >
          Magical Characters
        </h1>
        <div className="glow-divider w-32 mb-4" />
        <p className="text-amber-50/40 max-w-lg">
          Browse the complete registry of witches, wizards, and magical beings from the wizarding world.
        </p>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-3 mb-10">
        {filters.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`filter-btn flex items-center gap-2 ${filter === key ? "active" : ""}`}
          >
            <Icon size={14} strokeWidth={1.5} />
            {label}
  useEffect(() => {
    fetch("https://hp-api.onrender.com/api/characters")
      .then((res) => res.json())
      .then((data) => {
        setCharacters(data.slice(0, 24));
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching characters:", err);
        setLoading(false);
      });
  }, []);
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2 text-xs text-amber-50/30">
          <span style={{ fontFamily: "'Cinzel', serif" }}>
            {filteredCharacters.length} entries
          </span>
        </div>
      </div>

      {/* Characters Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredCharacters.map((character, index) => (
          <CharacterCard key={index} character={character} /> // BUG-09: Lint/performance — array index used as 'key' instead of a stable unique identifier (e.g. character.id)
        ))}
      </div>

      {filteredCharacters.length === 0 && (
        <div className="text-center py-20">
          <Users size={36} className="text-amber-500/20 mx-auto mb-4" strokeWidth={1} />
          <p className="text-amber-50/30" style={{ fontFamily: "'Cinzel', serif" }}>
            No characters found
          </p>
        </div>
      )}
    </div>
  );
}
