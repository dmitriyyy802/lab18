import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      
      <nav>
        <Link to="/about">Про мене</Link>
        <Link to="/my-city">Моє місто</Link>
        <Link to="/my-future">Майбутнє</Link>
      </nav>
    </header>
  );
}

export default Header;