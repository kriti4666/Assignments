import React, { useState, useEffect } from "react";
import { getCharacterByID, type Character,  } from "../API/api";
import { useParams, Link } from "react-router-dom";

const SingleCharacter: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [singleChar, setSingleChar] = useState<Character | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    
    const fetchCharacter = async () => {
      setLoading(true);
      setError(null);
      try {
        const characterId = parseInt(id, 10);
        const data = await getCharacterByID(characterId);
        setSingleChar(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load character");
      } finally {
        setLoading(false);
      }
    };

    fetchCharacter();
  }, [id]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return (
      <div>
        <p>Error: {error}</p>
        <Link to="/characters">Back to Characters</Link>
      </div>
    );
  }

  if (!singleChar) {
    return <div>Character not found</div>;
  }

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
      <Link to="/characters" style={{ marginBottom: "20px", display: "block" }}>
        ← Back to Characters
      </Link>
      <div
        style={{
          border: "1px solid #ccc",
          padding: "20px",
          borderRadius: "8px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        }}
      >
        <img
          src={singleChar.image}
          alt={singleChar.name}
          style={{
            width: "100%",
            borderRadius: "8px",
            marginBottom: "20px",
          }}
        />
        <h2>{singleChar.name}</h2>
        <p>
          <strong>Status:</strong> {singleChar.status}
        </p>
        <p>
          <strong>Species:</strong> {singleChar.species}
        </p>
        <p>
          <strong>Gender:</strong> {singleChar.gender}
        </p>
        {singleChar.type && (
          <p>
            <strong>Type:</strong> {singleChar.type}
          </p>
        )}
        <p>
          <strong>Origin:</strong> {singleChar.origin.name}
        </p>
        <p>
          <strong>Location:</strong> {singleChar.location.name}
        </p>
        <p>
          <strong>Episodes:</strong> {singleChar.episode.length}
        </p>
      </div>
    </div>
  );
};

export default SingleCharacter;

