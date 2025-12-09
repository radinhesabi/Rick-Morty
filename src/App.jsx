import "./App.css";
import Navbar from "./components/Navbar";
import CharacterList from "./components/CharacterList";
import CharacterDetail from "./components/CharacterDetail";
import Modal from "./components/Modal";
import { Character } from "./components/CharacterList";
import { TrashIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { h2 } from "framer-motion/client";

function App() {
  const [characters, setCharacters] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [selectedCharacter, setCharacter] = useState(null);
  const [favourites, setFavourites] = useState(
    JSON.parse(localStorage.getItem("favs")) || []
  );
  const [isOpen, setIsOpen] = useState(false);

  const selectCharacter = (id) => {
    const selectedC = characters.find((c) => c.id === id);
    setCharacter(
      !selectedCharacter
        ? selectedC
        : selectedCharacter.id === id
        ? null
        : selectedC
    );
  };
  const addToFavourites = (id) => {
    if (favourites.includes(id)) {
      setFavourites((fs) => fs.filter((f) => f !== id));
    } else {
      setFavourites((fs) => [...fs, id]);
    }
  };
  const deleteFavourite = (id) => {
    if (favourites.includes(id)) {
      setFavourites((favs) => favs.filter((i) => i !== id));
    } else {
      return;
    }
  };
  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    const loadData = async () => {
      try {
        const apiReq =
          (searchValue &&
            `https://rickandmortyapi.com/api/character/?name=${searchValue}`) ||
          "https://rickandmortyapi.com/api/character";
        const fetchData = await toast.promise(axios.get(apiReq, { signal }), {
          loading: "Searching...",
          success: <b>Enjoy!</b>,
          error: <b>Could not find any character.</b>,
        });

        setCharacters(fetchData.data.results);
      } catch (err) {
        setCharacters([]);
      }
    };
    loadData();

    return () => {
      controller.abort();
    };
  }, [searchValue]);
  useEffect(() => {
    localStorage.setItem("favs", JSON.stringify(favourites));
  }, [favourites]);

  //

  return (
    <div className="app">
      <Modal isOpen={isOpen} setIsOpen={setIsOpen} title={"Favourites"}>
        {(favourites &&
          favourites.length > 0 &&
          favourites.map((f) => {
            const favouriteCharacter = characters.find((c) => c.id === f);
            if (!favouriteCharacter) return null;
            return (
              <Character
                item={favouriteCharacter}
                selectedCharacter={selectedCharacter}
                selectCharacter={selectCharacter}
                key={favouriteCharacter.id}
              >
                <button
                  className="icon red"
                  onClick={() => {
                    deleteFavourite(parseInt(f));
                  }}
                >
                  <TrashIcon />
                </button>
              </Character>
            );
          })) || (
          <h2
            style={{
              color: "#767d94ff",
            }}
          >
            Nothing here!
          </h2>
        )}
      </Modal>
      <Navbar
        searchResault={characters.length}
        favourites={favourites.length}
        setIsOpen={setIsOpen}
      >
        <input
          onChange={(e) => {
            setSearchValue(e.target.value);
          }}
          value={searchValue}
          type="text"
          className="text-field"
          placeholder="search ..."
        />
      </Navbar>
      <Main>
        <CharacterList
          characters={characters}
          selectCharacter={selectCharacter}
          selectedCharacter={selectedCharacter}
        />
        <CharacterDetail
          selectedCharacter={selectedCharacter}
          addToFavourites={addToFavourites}
          favourites={favourites}
        />
      </Main>
      <Toaster />
    </div>
  );
}

export default App;

function Main({ children }) {
  return <div className="main">{children}</div>;
}
