import React, { useState, useEffect } from "react";
import { getEpisodeByID, type Episode,  } from "../API/api";
import { useParams, Link } from "react-router-dom";

const SingleEpisode: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [episode, setEpisode] = useState<Episode | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchEpisode = async () => {
      setLoading(true);
      setError(null);
      try {
        const episodeId = parseInt(id, 10);
        const data = await getEpisodeByID(episodeId);
        setEpisode(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load episode");
      } finally {
        setLoading(false);
      }
    };

    fetchEpisode();
  }, [id]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return (
      <div>
        <p>Error: {error}</p>
        <Link to="/episodes">Back to Episodes</Link>
      </div>
    );
  }

  if (!episode) {
    return <div>Episode not found</div>;
  }

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
      <Link to="/episodes" style={{ marginBottom: "20px", display: "block" }}>
        ← Back to Episodes
      </Link>
      <div
        style={{
          border: "1px solid #ccc",
          padding: "20px",
          borderRadius: "8px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        }}
      >
        <h2>{episode.name}</h2>
        <p>
          <strong>Episode:</strong> {episode.episode}
        </p>
        <p>
          <strong>Air Date:</strong> {episode.air_date}
        </p>
        <p>
          <strong>Characters:</strong> {episode.characters.length}
        </p>
      </div>
    </div>
  );
};

export default SingleEpisode;

