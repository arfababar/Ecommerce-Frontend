import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { CartContext } from "../context/CartContext"; // import context

function Navbar() {
  const { cartCount } = useContext(CartContext); // get count from context

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>
        <span style={styles.logoText}>Soleile.pk</span>
      </Link>
      <div style={styles.menu}>
        <Link to="/cart" style={styles.cartIcon}>
          <FaShoppingCart size={22} />
          {cartCount > 0 && <span style={styles.badge}>{cartCount}</span>}
        </Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 50px",
    backgroundColor: "#ffe6f0",
    borderRadius: "15px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    margin: "10px 20px",
  },
  logo: {
    textDecoration: "none",
  },
  logoText: {
    fontSize: "26px",
    fontWeight: "700",
    color: "#ff3399",
    fontFamily: "'Poppins', sans-serif",
  },
  menu: {
    display: "flex",
    alignItems: "center",
  },
  cartIcon: {
    position: "relative",
    color: "#ff3399",
    textDecoration: "none",
    display: "flex",
    alignItems: "center",
  },
  badge: {
    position: "absolute",
    top: "-5px",
    right: "-10px",
    backgroundColor: "#ff66aa",
    color: "#fff",
    borderRadius: "50%",
    padding: "2px 6px",
    fontSize: "12px",
    fontWeight: "bold",
  },
};

export default Navbar;
