import React, { useEffect, useState, ChangeEvent } from "react";
import { getCharacters, Character, ApiResponse } from "../API/api";
import CharacterCard from "../components/CharacterCard";
import Pagination from "../components/Pagination";

const Charaters: React.FC = () => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [page, setPage] = useState<number>(1);
  const [pages, setPages] = useState<number>(1);
  const [search, setSearch] = useState<string>("");
  const [status, setStatus] = useState<string>("");
  const [species, setSpecies] = useState<string>("");

  useEffect(() => {
    getCharaterData();
  }, [page, search, status, species]);

  const getCharaterData = async (): Promise<void> => {
    try {
      const data: ApiResponse<Character> = await getCharacters(
        page,
        search || undefined,
        status || undefined,
        species || undefined
      );
      setCharacters(data.results);
      setPages(data.info.pages);
    } catch (error) {
      console.error(error);
      setCharacters([]);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Characters</h3>

      <div style={{ marginBottom: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <input
          placeholder="Search by name..."
          value={search}
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            setPage(1);
            setSearch(e.target.value);
          }}
          style={{ padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }}
        />

        <select
          value={status}
          onChange={(e: ChangeEvent<HTMLSelectElement>) => {
            setPage(1);
            setStatus(e.target.value);
          }}
          style={{ padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }}
        >
          <option value="">All Status</option>
          <option value="alive">Alive</option>
          <option value="dead">Dead</option>
          <option value="unknown">Unknown</option>
        </select>

        <select
          value={species}
          onChange={(e: ChangeEvent<HTMLSelectElement>) => {
            setPage(1);
            setSpecies(e.target.value);
          }}
          style={{ padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }}
        >
          <option value="">All Species</option>
          <option value="alien">Alien</option>
          <option value="human">Human</option>
        </select>
      </div>

      <Pagination page={page} setPage={setPage} pages={pages} />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {characters.length === 0 ? (
          <p>No characters found. Try adjusting your filters.</p>
        ) : (
          characters.map((char) => (
            <CharacterCard key={char.id} character={char} />
          ))
        )}
      </div>
    </div>
  );
};

export default Charaters;

