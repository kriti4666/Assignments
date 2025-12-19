import React, { useState, useEffect } from "react";
import { getLocationByID, type Location,  } from "../API/api";
import { useParams, Link } from "react-router-dom";

const SingleLocation: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [location, setLocation] = useState<Location | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchLocation = async () => {
      setLoading(true);
      setError(null);
      try {
        const locationId = parseInt(id, 10);
        const data = await getLocationByID(locationId);
        setLocation(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load location");
      } finally {
        setLoading(false);
      }
    };

    fetchLocation();
  }, [id]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return (
      <div>
        <p>Error: {error}</p>
        <Link to="/locations">Back to Locations</Link>
      </div>
    );
  }

  if (!location) {
    return <div>Location not found</div>;
  }

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
      <Link to="/locations" style={{ marginBottom: "20px", display: "block" }}>
        ← Back to Locations
      </Link>
      <div
        style={{
          border: "1px solid #ccc",
          padding: "20px",
          borderRadius: "8px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        }}
      >
        <h2>{location.name}</h2>
        <p>
          <strong>Type:</strong> {location.type}
        </p>
        <p>
          <strong>Dimension:</strong> {location.dimension}
        </p>
        <p>
          <strong>Residents:</strong> {location.residents.length}
        </p>
      </div>
    </div>
  );
};

export default SingleLocation;

