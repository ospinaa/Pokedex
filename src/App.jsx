import { Route, Routes } from "react-router-dom";
import { Pokedex } from "./pages/Pokedex";
import { PokemonDetail } from "./pages/PokemonDetail";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<h1>Inicio</h1>} />
        <Route path="/pokemon" element={<Pokedex />} />
        <Route path="/pokemon/:id" element={<PokemonDetail />} />
      </Routes>
    </>
  );
}

export default App;