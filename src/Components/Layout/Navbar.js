import React, { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">DataVinci</div>
      <button className="hamburger" onClick={() => setOpen(!open)}>
        ☰
      </button>
      <ul className={open ? "nav-links active" : "nav-links"}>
        <li>Home</li>
        <li>About</li>
        <li>Services</li>
        <li>Contact</li>
      </ul>
    </nav>
  );
}

export default Navbar;
