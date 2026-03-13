import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const Pokedex = () => {

  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {

    const getData = async () => {

      const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
      const pokes = await res.json();

      setData(pokes.results);

    };

    getData();

  }, []);

  return (
    <>
      <h1>Pokedex</h1>

      {data.map((poke, index) => {

        const id = poke.url.split("/")[6];

        return (
          <div key={index}>
            <p>{poke.name}</p>

            <button onClick={() => navigate(`/pokemon/${id}`)}>
              Ver detalle
            </button>
          </div>
        );
      })}
    </>
  );
};