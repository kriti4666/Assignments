import React from "react";
import { NavLink } from "react-router-dom";

const Menu: React.FC = () => {
  return (
    <header
      style={{
        padding: "20px",
        borderBottom: "1px solid #ccc",
        marginBottom: "20px",
      }}
    >
      <NavLink
        to="/"
        style={({ isActive }) => ({
          marginRight: "20px",
          textDecoration: "none",
          color: isActive ? "#007bff" : "#333",
          fontWeight: isActive ? "bold" : "normal",
        })}
      >
        Home
      </NavLink>
      {" | "}
      <NavLink
        to="/characters"
        style={({ isActive }) => ({
          marginRight: "20px",
          marginLeft: "20px",
          textDecoration: "none",
          color: isActive ? "#007bff" : "#333",
          fontWeight: isActive ? "bold" : "normal",
        })}
      >
        Characters
      </NavLink>
      {" | "}
      <NavLink
        to="/locations"
        style={({ isActive }) => ({
          marginRight: "20px",
          marginLeft: "20px",
          textDecoration: "none",
          color: isActive ? "#007bff" : "#333",
          fontWeight: isActive ? "bold" : "normal",
        })}
      >
        Locations
      </NavLink>
      {" | "}
      <NavLink
        to="/episodes"
        style={({ isActive }) => ({
          marginLeft: "20px",
          textDecoration: "none",
          color: isActive ? "#007bff" : "#333",
          fontWeight: isActive ? "bold" : "normal",
        })}
      >
        Episodes
      </NavLink>
    </header>
  );
};

export default Menu;

