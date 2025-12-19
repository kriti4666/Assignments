import React, { useEffect, useState, type ChangeEvent,  } from "react";
import { getLocations, type Location,type ApiResponse } from "../API/api";
import Pagination from "../components/Pagination";
import { Link } from "react-router-dom";

const Locations: React.FC = () => {
  const [locations, setLocations] = useState<Location[]>([]);
  const [page, setPage] = useState<number>(1);
  const [pages, setPages] = useState<number>(1);
  const [search, setSearch] = useState<string>("");
  const [type, setType] = useState<string>("");
  const [dimension, setDimension] = useState<string>("");

  useEffect(() => {
    const getLocationData = async (): Promise<void> => {
    try {
      const data: ApiResponse<Location> = await getLocations(
        page,
        search,
        type,
        dimension
      );
      setLocations(data.results);
      setPages(data.info.pages);
    } catch (error) {
      console.error(error);
      setLocations([]);
    }
  };
    getLocationData();
  }, [page, search, type, dimension]);

  
  return (
    <div>
      <h3>Locations</h3>

      <input
        placeholder="Search by name..."
        value={search}
        onChange={(e: ChangeEvent<HTMLInputElement>) => {
          setPage(1);
          setSearch(e.target.value);
        }}
      />

      <input
        placeholder="Filter by type..."
        value={type}
        onChange={(e: ChangeEvent<HTMLInputElement>) => {
          setPage(1);
          setType(e.target.value);
        }}
      />

      <input
        placeholder="Filter by dimension..."
        value={dimension}
        onChange={(e: ChangeEvent<HTMLInputElement>) => {
          setPage(1);
          setDimension(e.target.value);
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
        {locations.map((location) => (
          <div
            key={location.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              borderRadius: "8px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
          >
            <Link 
              to={`/locations/${location.id}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <h4>{location.name}</h4>
              <p>
                <strong>Type:</strong> {location.type}
              </p>
              <p>
                <strong>Dimension:</strong> {location.dimension}
              </p>
              <p>
                <strong>Residents:</strong> {location.residents.length}
              </p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Locations;

