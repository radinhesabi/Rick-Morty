import { ArrowUpCircleIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

function CharacterDetail({ selectedCharacter, addToFavourites, favourites }) {
  const [characterData, setNewCharacterData] = useState(null);
  const [characterEpisodes, setCharacterEpisodes] = useState([]);
  const [rotate, setRotate] = useState(false);

  const checkIsFavourite = selectedCharacter
    ? favourites.some((f) => f === selectedCharacter.id)
    : false;
  
  const changeSortEpisode = () => {
    setCharacterEpisodes((episodes) => [...episodes].reverse());
  };

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    async function loadDetails() {
      if (!selectedCharacter) {
        setNewCharacterData(null);
        return;
      }
      const apiReq = `https://rickandmortyapi.com/api/character/${selectedCharacter.id}`;
      try {
        const data = await toast.promise(axios.get(apiReq, { signal }), {
          loading: "Founding...",
          success: <b>Character selected!</b>,
          error: <b>Could not found.</b>,
        });
        const episodesData = await Promise.all(
          data.data.episode.map(async (url) => {
            try {
              const res = await axios.get(url, { signal });
              return res.data;
            } catch (err) {
              toast.error(err.message);
              return null;
            }
          })
        );
        setCharacterEpisodes(episodesData);
        setNewCharacterData(data.data);
        console.log(data.data);
      } catch (err) {
        setNewCharacterData(null);
      }
    }
    loadDetails();

    return () => {
      controller.abort();
    };
  }, [selectedCharacter]);
  useEffect(() => {
    return () => {
      setRotate(false);
    };
  }, [selectedCharacter]);

  if (!characterData) {
    return (
      <h2 style={{ color: "#91B6C7", padding: "0 100px 0 0" }}>
        Please Select a character
      </h2>
    );
  }
  return (
    <div style={{ flex: 1 }}>
      <div className="character-detail">
        <img
          src={characterData.image}
          alt={characterData.name}
          className="character-detail__img"
        />
        <div className="character-detail__info">
          <h3 className="name">
            <span>{characterData.gender === "Male" ? "👨" : "👩"}</span>
            <span>&nbsp;{characterData.name}</span>
          </h3>
          <div className="info">
            <span
              className={`status ${
                characterData.status === "Dead" ? "red" : "green"
              }`}
            ></span>
            <span>&nbsp;{characterData.status}</span>
            <span> - &nbsp;{characterData.species}</span>
          </div>
          <div className="location">
            <p>Last known location:</p>
            <p>{characterData.location.name}</p>
          </div>
          <div className="actions">
            <button
              className="btn btn--primary"
              onClick={() => {
                addToFavourites(parseInt(selectedCharacter.id));
                checkIsFavourite
                  ? toast.error(
                      `${selectedCharacter.name} has been removed from favourites`
                    )
                  : toast.success(
                      `${selectedCharacter.name} has been added to favourites!`
                    );
              }}
            >
              {!checkIsFavourite
                ? "Add to favourite"
                : "remove from favourites"}
            </button>
          </div>
        </div>
      </div>
      <div className="character-episodes">
        <div className="title">
          <h2>List of Episodes:</h2>
          <SortEpisodesBtn
            changeSortEpisode={changeSortEpisode}
            rotate={rotate}
            setRotate={setRotate}
          />
        </div>
        <ul>
          {characterEpisodes.map((e, index) => (
            <li key={e.id}>
              <div className="">
                {String(index + 1).padStart(2, "0")} {e.episode} :{" "}
                <strong>{e.name}</strong>
              </div>
              <div className="badge badge--secondary">{e.air_date}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function SortEpisodesBtn({ changeSortEpisode, rotate, setRotate }) {
  return (
    <button
      onClick={() => {
        const newRotate = !rotate;
        setRotate((r) => !r);
        changeSortEpisode();
        toast((t) => (
          <span>
            has been sort by{"  "}
            <b>{newRotate ? "Newest to oldest" : "Oldest to newest"}</b>
            {"   "}
            <button
              onClick={() => {
                toast.dismiss(t.id);
                changeSortEpisode();
                setRotate((r) => !r);
              }}
              style={{
                padding: "4px 8px",
                border: "1px solid #454343ff",
                borderRadius: "5px",
                margin: "0 0 0 2px",
              }}
            >
              Undo
            </button>
          </span>
        ));
      }}
    >
      <ArrowUpCircleIcon
        className="icon"
        style={{ rotate: rotate ? "180deg" : "" }}
      />
    </button>
  );
}

export default CharacterDetail;
