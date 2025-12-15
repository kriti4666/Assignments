import React from 'react'
import {Link} from "react-router-dom";

const CharacterCard = ({character}) => {
  console.log("cha:", character)
  return (
    <div>
      <Link to={`/characters/${character.id}`}>
        <div>
          <img src={character.image} alt={character.name}/>
          <p>Name: {character.name}</p>
          <p>Status: {character.status}</p>
          <p>Species: {character.species }</p>
        </div>
      </Link>
    </div>
  )
}

export default CharacterCard