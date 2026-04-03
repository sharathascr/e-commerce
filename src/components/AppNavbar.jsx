import React, { useContext } from "react";
import meeshoLogo from "../assets/meeshoLogo.png";
import "../styles/AppNavbar.css";
import { Link } from "react-router-dom";
import { AppContext } from "../contextApi/AppContextWrapper";

function AppNavbar() {
  const { inputValue, setInputValue } = useContext(AppContext);
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">
          <img src={meeshoLogo} alt="Meesho Logo" className="navbar-logo" />
        </Link>
      </div>
      <ul className="navbar-menu">
        <li className="navbar-item">
          <input
            type="text"
            placeholder="Search for products, brands and more"
            className="navbar-search"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
        </li>
        <li className="navbar-item">
          <Link to="/signin">Sign In</Link>
        </li>
        <li className="navbar-item">
          <Link to="/signup">Sign Up</Link>
        </li>
        <li className="navbar-item">
          <Link to="/profile">Profile</Link>
        </li>
        <li className="navbar-item">
          <Link to="/cart">Cart</Link>
        </li>
      </ul>
    </nav>
  );
}

export default AppNavbar;
