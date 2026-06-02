import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="site-navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          ⛺ SMART CAMP
        </Link>
        <ul className="navbar-menu">
          <li><Link to="/">🏠Asosiy</Link></li>
          <li><a href="#program">👨‍💻Dasturlar</a></li>
          <li><a href="#stats">💯Natijalar</a></li>
        </ul>
        <div className="navbar-actions">
          <Link to="/registration" className="btn-nav-register">Ro'yxatdan o'tish</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;