import React from "react";
import { Link } from "react-router-dom";

function Header() {
  // Placeholder for cart count
  return (
    <header>
      <nav>
        <Link to="/">Home</Link> | <Link to="/products">Products</Link> |{" "}
        <Link to="/cart">Cart</Link>
      </nav>
      <div className="cart-icon">
        🛒 <span>0</span>
      </div>
    </header>
  );
}

export default Header;
