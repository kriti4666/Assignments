import React from "react";
import { useState, useEffect } from "react";
import { getCharacters } from "../API/api";
import CharacterCard from "../components/CharacterCard";
import Pagination from "../components/Pagination";

const Charaters = () => {
  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [species, setSpecies] = useState("");


  useEffect(() => {
    getCharaterData();
    console.log("characters:", characters);
  }, [page, search, status, species]);

  const getCharaterData = async () => {
    try {
      const data = await getCharacters(page, search, status, species);
      setCharacters(data.results);
      console.log(data.results)
      setPages(data.info.pages);
    } catch (error) {
        console.log(error)
        setCharacters([])
    }
  };
  return (
    <div>
      <h3>Charaters</h3>
      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => {
            setPage(1);
            setSearch(e.target.value)
        }}
      />
      <select name="" id="" onChange={(e) => setStatus(e.target.value)}>
        <option value="">Status</option>
        <option value="Alive">Alive</option>
        <option value="Dead">Dead</option>
        <option value="unknown">unknown</option>
      </select>
      <select name="" id="" onChange={(e) => setSpecies(e.target.value)}>
        <option value="">Species</option>
        <option value="alien">Alien</option>
        <option value="human">Human</option>

      </select>


      <Pagination page={page} setPage={setPage} pages={pages}/>

      <div style={{display: "grid", gridTemplateColumns: "repeat(3,1fr", gap:"20px"}}>
        { characters?.map((char) => (
            <CharacterCard key={char.id} character={char}/>
        ))}
      </div>


    </div>
  );    
};

export default Charaters;
