import React, { useState, useContext } from 'react';
import './Navbar.css';
import logo from '../Assets/logo.png';
import cart_icon from '../Assets/cart_icon.png';
import { Link } from 'react-router-dom';
import { ShopContext } from '../../Context/ShopContext';

const Navbar = () => {
  const [menu, setMenu] = useState("shop");
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartItems } = useContext(ShopContext);
  const totalItems = Object.values(cartItems).reduce((acc, qty) => acc + qty, 0);

  const handleMenuClick = (menuName) => {
    setMenu(menuName);
    setMenuOpen(false); // close menu when link clicked
  };

  return (
    <div className="navbar">
      {/* --- Logo Section --- */}
      <div className="nav-logo">
        <img src={logo} alt="logo" />
        <p>SHOPPER</p>
      </div>

      {/* --- Menu Links --- */}
      <ul className={`nav-menu ${menuOpen ? "active" : ""}`}>
        <li onClick={() => handleMenuClick("shop")}>
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>Shop</Link>
          {menu === "shop" && <hr />}
        </li>
        <li onClick={() => handleMenuClick("mens")}>
          <Link to="/mens" style={{ textDecoration: 'none', color: 'inherit' }}>Men</Link>
          {menu === "mens" && <hr />}
        </li>
        <li onClick={() => handleMenuClick("womens")}>
          <Link to="/womens" style={{ textDecoration: 'none', color: 'inherit' }}>Women</Link>
          {menu === "womens" && <hr />}
        </li>
        <li onClick={() => handleMenuClick("kids")}>
          <Link to="/kids" style={{ textDecoration: 'none', color: 'inherit' }}>Kids</Link>
          {menu === "kids" && <hr />}
        </li>
      </ul>

      {/* --- Login + Cart --- */}
      <div className="nav-login-cart">
        <Link to="/login">
          <button>Login</button>
        </Link>

        <Link to="/cart">
          <div className="nav-cart-icon">
            <img src={cart_icon} alt="cart" />
            {totalItems > 0 && <div className="nav-cart-count">{totalItems}</div>}
          </div>
        </Link>
      </div>

      {/* --- Hamburger Icon --- */}
      <div className={`hamburger ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(!menuOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  );
};

export default Navbar;
