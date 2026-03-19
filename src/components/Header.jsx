import { Link } from "react-router-dom";
import { FaHome, FaTelegramPlane, FaBars } from "react-icons/fa";
import { IoMdContact } from "react-icons/io";
import { CgDanger } from "react-icons/cg";
import { useState } from "react";
import logo from "../assets/logo.png";
// import "./header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">

      <Link to="/" className="logo">
        <img src={logo} alt="All Yono Games" style={{ height: "50px", width: "50px" }} />
      </Link>

      <nav className="nav-telegram">
          <a
            href="https://t.me/allyonogamedwnlod"
            target="_blank"
            rel="noreferrer"
          >
            <FaTelegramPlane /> Telegram
          </a>
        </nav>

      {/* Hamburger */}
      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        <FaBars />
      </div>

      <div className={`nav-container ${menuOpen ? "active" : ""}`}>

        <nav className="nav-links">
          <Link to="/">
            <FaHome /> Home
          </Link>

          <Link to="/about">
            <IoMdContact /> About
          </Link>

          <Link to="/disclaimer">
            <CgDanger /> Disclaimer
          </Link>
        </nav>

      </div>
    </header>
  );
};

export default Header;