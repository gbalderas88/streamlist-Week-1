/**
 * Navigation component: menu using react-router Link
 */

import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navigation() {
  const location = useLocation();

  const linkClass = (path) =>
    `nav-link ${location.pathname === path ? 'active' : ''}`;

  return (
    <nav style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
      <Link to="/" className={linkClass('/')}>
        <span className="material-icons" aria-hidden>playlist_play</span>
        <span>StreamList</span>
      </Link>

      <Link to="/movies" className={linkClass('/movies')}>
        <span className="material-icons" aria-hidden>movie</span>
        <span>Movies</span>
      </Link>

      <Link to="/cart" className={linkClass('/cart')}>
        <span className="material-icons" aria-hidden>shopping_cart</span>
        <span>Cart</span>
      </Link>

      <Link to="/about" className={linkClass('/about')}>
        <span className="material-icons" aria-hidden>info</span>
        <span>About</span>
      </Link>
    </nav>
  );
}

export default Navigation;
