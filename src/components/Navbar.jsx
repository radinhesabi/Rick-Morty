import { HeartIcon } from "@heroicons/react/24/outline";
function Navbar({ searchResault, children, favourites, setIsOpen }) {
  return (
    <nav className="navbar">
      <div className="navbar__logo">LOGO 😍</div>
      {children}
      <div className="navbar__result">{`Found ${searchResault} characters`}</div>
      <button
        className="heart"
        onClick={() => {
          setIsOpen((is) => !is);
        }}
      >
        <HeartIcon className="icon" />
        <span className="badge">{favourites}</span>
      </button>
    </nav>
  );
}

export default Navbar;
