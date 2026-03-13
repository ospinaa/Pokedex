import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export const PokemonDetail = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {

    const getPokemon = async () => {

      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
      const data = await res.json();

      setPokemon(data);

    };

    getPokemon();

  }, [id]);

  if (!pokemon) return <p>Cargando...</p>;

  return (
    <>
      <h1>{pokemon.name}</h1>

      <p>Altura: {pokemon.height}</p>
      <p>Peso: {pokemon.weight}</p>

      <img src={pokemon.sprites.front_default} />

      <br />

      <button onClick={() => navigate(-1)}>
        Volver
      </button>
    </>
  );
};