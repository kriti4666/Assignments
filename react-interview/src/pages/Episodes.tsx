import React, { useEffect, useState,type ChangeEvent } from "react";
import { getEpisodes, type Episode, type ApiResponse } from "../API/api";
import Pagination from "../components/Pagination";
import { Link } from "react-router-dom";

const Episodes: React.FC = () => {
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [page, setPage] = useState<number>(1);
  const [pages, setPages] = useState<number>(1);
  const [search, setSearch] = useState<string>("");
  const [episodeFilter, setEpisodeFilter] = useState<string>("");

  useEffect(() => {
    const getEpisodeData = async (): Promise<void> => {
      try {
        const data: ApiResponse<Episode> = await getEpisodes(
          page,
          search,
          episodeFilter
        );
        setEpisodes(data.results);
        setPages(data.info.pages);
      } catch (error) {
        console.error(error);
        setEpisodes([]);
      }
    };
    getEpisodeData();
  }, [page, search, episodeFilter]);


  return (
    <div>
      <h3>Episodes</h3>

      <input
        placeholder="Search by name..."
        value={search}
        onChange={(e: ChangeEvent<HTMLInputElement>) => {
          setPage(1);
          setSearch(e.target.value);
        }}
      />

      <input
        placeholder="Filter by episode code (e.g., S01E01)..."
        value={episodeFilter}
        onChange={(e: ChangeEvent<HTMLInputElement>) => {
          setPage(1);
          setEpisodeFilter(e.target.value);
        }}
      />

      <Pagination page={page} setPage={setPage} pages={pages} />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {episodes.map((episode) => (
          <div
            key={episode.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              borderRadius: "8px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
          >
            <Link 
              to={`/episodes/${episode.id}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <h4>{episode.name}</h4>
              <p>
                <strong>Episode:</strong> {episode.episode}
              </p>
              <p>
                <strong>Air Date:</strong> {episode.air_date}
              </p>
              <p>
                <strong>Characters:</strong> {episode.characters.length}
              </p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Episodes;

