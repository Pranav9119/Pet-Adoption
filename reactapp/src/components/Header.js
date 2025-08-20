import { Link } from "react-router-dom";
import React from "react";

export default function Header() {
  return (
    <header className="app-header">
      <div className="header-inner">
        <Link className="brand" to="/pets" aria-label="Pawdopt Home">
          <span className="logo" aria-hidden="true" />
          Pawdopt
        </Link>
        <nav className="primary-nav">
          <Link to="/pets">Home</Link>
          <Link to="/favourites">Favourites</Link>
          <Link to="/register">Register</Link>
          <Link className="cta" to="/login">Login</Link>
        </nav>
      </div>
    </header>
  );
}
