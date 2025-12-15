import React from "react";
import { useState, useEffect } from "react";
import { getCharByID } from "../API/api";

const SingleCharacter = () => {
  const { id } = useParams();
  const [singleChar, setSingleChar] = useState(null);
  const [laoding, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    getCharByID(id).then(setSingleChar);
    setLoading(False);
  }, [id]);

  return (
    <div>
      <img src={character.image} alt={character.name} />
      <p>Name: {character.name}</p>
      <p>Status: {character.status}</p>
      <p>Species: {character.species}</p>
      <p>Gender: {character.gender}</p>
    </div>
  );
};

export default SingleCharacter;
