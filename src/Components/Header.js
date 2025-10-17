import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import Cookies from "universal-cookie";
import axios from "axios";
function Header() {
  const cookie = new Cookies(); // Create a new instance of the Cookies();
  const token = cookie.get("Bearer");
  const [isOpen, setIsOpen] = useState(false);
  function handleLogout() {
    axios.post(`http://127.0.0.1:8000/api/logout`, null, {
      headers: {
        Authorization: "Bearer " + token,
      },
    });
    cookie.remove("Bearer");
    window.location.pathname = "/";
  }
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Store
      </Link>
      <div className={`nav-links ${isOpen ? "open" : ""}`}>
        <Link to="/">Home</Link>
        {token ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link onClick={handleLogout}>Log Out</Link>
          </>
        ) : (
          <>
            <Link to="/signup">Sign Up</Link>
            <Link to="/login">Login</Link>
          </>
        )}
      </div>
      <FontAwesomeIcon
        className="menu-toggle"
        icon={faBars}
        size="2x"
        onClick={() => setIsOpen(!isOpen)}
        style={{ cursor: "pointer" }}
      />
    </nav>
  );
}

export default Header;
