import React from 'react';
import { Link } from "react-router-dom";
import type { Character } from '../API/api';

interface CharacterCardProps {
  character: Character;
}

const CharacterCard: React.FC<CharacterCardProps> = ({ character }) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        borderRadius: "8px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        transition: "transform 0.2s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.05)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
      }}
    >
      <Link to={`/characters/${character.id}`} style={{ textDecoration: "none", color: "inherit" }}>
        <div>
          <img 
            src={character.image} 
            alt={character.name}
            style={{
              width: "100%",
              borderRadius: "8px",
              marginBottom: "10px",
            }}
          />
          <p><strong>Name:</strong> {character.name}</p>
          <p><strong>Status:</strong> {character.status}</p>
          <p><strong>Species:</strong> {character.species}</p>
        </div>
      </Link>
    </div>
  );
};

export default CharacterCard;

