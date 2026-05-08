import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/favourites">Favourites</Link>
      </nav>
    </header>
  );
}

export default Header;