import { EyeIcon } from "@heroicons/react/24/outline";
import { EyeSlashIcon } from "@heroicons/react/24/outline";

function CharacterList({ characters, selectCharacter, selectedCharacter }) {
  return (
    <div className="characters-list">
      {characters.map((character) => (
        <Character
          key={character.id}
          item={character}
          selectCharacter={selectCharacter}
          selectedCharacter={selectedCharacter}
        />
      ))}
    </div>
  );
}

export default CharacterList;

function Character({ item, selectCharacter, selectedCharacter, children }) {
  return (
    <div className="list__item">
      <img src={item.image} alt={item.name} />
      <CharacterName character={item} />
      <CharacterInfo item={item} />
      {!children ? (
        <button
          className="icon red"
          onClick={() => {
            selectCharacter(item.id);
          }}
        >
          {!selectedCharacter ? (
            <EyeIcon />
          ) : item.id !== selectedCharacter.id ? (
            <EyeIcon />
          ) : (
            <EyeSlashIcon />
          )}
        </button>
      ) : (
        children
      )}
    </div>
  );
}
function CharacterName({ character }) {
  return (
    <h3 className="name">
      <span>{character.gender === "Male" ? "👨" : "👩"}</span>
      <span> {character.name}</span>
    </h3>
  );
}
function CharacterInfo({ item }) {
  return (
    <div className="list-item__info info">
      <span
        className={`status ${item.status === "Dead" ? "red" : "green"}`}
      ></span>
      <span> {item.status}</span>
      <span> - {item.species}</span>
    </div>
  );
}
export { Character };
