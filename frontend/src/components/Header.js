import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext'; // 1. Import CartContext
import './Header.css';

function Header() {
  const { user, logout } = useContext(AuthContext);
  const { cartItems } = useContext(CartContext); // 2. Get cart items from context

  // 3. Calculate the total number of items in the cart
  const cartItemCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <header>
      <nav className="navbar">
        <div className="logo">
          <Link to="/"><img src="N:\pet-connect\images\petconnect logo.png" alt="Petconnect" /></Link>
        </div>
        <ul className="nav-links">
          <li><Link to="/">Home services</Link></li>
          <li><Link to="/shop">Shop</Link></li>
        </ul>
        <div className="nav-buttons">
          {/* 4. Add the Cart link with the item count */}
          <Link to="/cart" className="nav-link-item">Cart ({cartItemCount})</Link>
          
          {user ? (
            <>
              <Link to="/my-bookings" className="nav-link-item">My Bookings</Link>
              <span className="user-name">Welcome, {user.name}</span>
              <button onClick={logout} className="btn-secondary">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary">Login</Link>
              <Link to="/register" className="btn-primary">Register</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Header;