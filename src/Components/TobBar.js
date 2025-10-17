import { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";

function TobBar() {
    const [isOpen, setIsOpen] = useState(false);
    return (
<nav className="navbar">
      <Link className="logo"to={"/"}>
        Store
      </Link>
      <div className={`nav-links ${isOpen ? "open" : ""}`}>
        <Link to="/">Go to Website</Link>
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
export default TobBar;