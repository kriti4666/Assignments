import React from "react";
import { Route, Routes } from "react-router-dom";
import Menu from "./components/Menu";
import Characters from "./pages/Charaters";
import Locations from "./pages/Locations";
import Episodes from "./pages/Episodes";
import SingleCharacter from "./components/SingleCharacter";
import SingleEpisode from "./components/SingleEpisode";
import SingleLocation from "./components/SingleLocation";
import Home from "./pages/Home.js";

const App: React.FC = () => {
  return (
    <div>
      <Menu />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/characters" element={<Characters />} />
        <Route path="/characters/:id" element={<SingleCharacter />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/locations/:id" element={<SingleLocation />} />
        <Route path="/episodes" element={<Episodes />} />
        <Route path="/episodes/:id" element={<SingleEpisode />} />
      </Routes>
    </div>
  );
};

export default App;

