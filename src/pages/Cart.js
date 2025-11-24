import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { FaTrash } from "react-icons/fa";

function Cart() {
  const { cartItems, setCartItems } = useContext(CartContext);
  const navigate = useNavigate();

  // Calculate total safely
  const total = cartItems.reduce(
    (sum, item) => sum + (item?.price || 0) * (item?.quantity || 0),
    0
  );

  const removeFromCart = (id, size) => {
    const filtered = cartItems.filter(
      (item) => !(item.id === id && item.size === size)
    );
    setCartItems(filtered);
  };

  const incrementQty = (item) => {
    setCartItems(
      cartItems.map((i) =>
        i.id === item.id && i.size === item.size
          ? { ...i, quantity: i.quantity + 1 }
          : i
      )
    );
  };

  const decrementQty = (item) => {
    setCartItems(
      cartItems
        .map((i) =>
          i.id === item.id && i.size === item.size
            ? { ...i, quantity: Math.max(i.quantity - 1, 1) }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Your Cart</h1>

      {cartItems.length === 0 ? (
        <p style={styles.empty}>Your cart is empty!</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={`${item.id}-${item.size}`} style={styles.item}>
              <img src={item.image} alt={item.name} style={styles.image} />
              <div style={styles.info}>
                <h3 style={styles.name}>{item.name}</h3>
                <p style={styles.size}>Size: {item.size}</p>
                <p style={styles.price}>
                  ${item.price} x {item.quantity} = ${item.price * item.quantity}
                </p>
                <div style={styles.qty}>
                  <button onClick={() => decrementQty(item)} style={styles.qtyBtn}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => incrementQty(item)} style={styles.qtyBtn}>+</button>
                </div>
              </div>
              <button
                style={styles.deleteBtn}
                onClick={() => removeFromCart(item.id, item.size)}
              >
                <FaTrash />
              </button>
            </div>
          ))}

          <div style={styles.actions}>
            <button style={styles.continueBtn} onClick={() => navigate("/")}>
              Continue Shopping
            </button>
            <div style={styles.totalSection}>
              <h2>Total: ${total.toFixed(2)}</h2>
              <button
                style={styles.checkoutBtn}
                onClick={() => navigate("/checkout")}
              >
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

const styles = {
  container: { padding: "40px 60px" },
  title: { textAlign: "center", fontSize: "28px", fontWeight: "700", color: "#ff3399", marginBottom: "30px" },
  empty: { textAlign: "center", fontSize: "18px", color: "#555" },
  item: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    padding: "15px",
    borderRadius: "15px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    marginBottom: "15px",
  },
  image: { width: "100px", height: "100px", objectFit: "cover", borderRadius: "10px" },
  info: { flex: 1 },
  name: { fontSize: "18px", fontWeight: "600", marginBottom: "5px" },
  size: { fontSize: "14px", marginBottom: "5px" },
  price: { fontSize: "16px", fontWeight: "bold", color: "#ff3399", marginBottom: "5px" },
  qty: { display: "flex", alignItems: "center", gap: "10px", marginBottom: "5px" },
  qtyBtn: {
    padding: "4px 8px",
    backgroundColor: "#ff3399",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  deleteBtn: {
    background: "none",
    border: "none",
    color: "#ff3399",
    cursor: "pointer",
    fontSize: "20px",
  },
  actions: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "30px", flexWrap: "wrap" },
  continueBtn: { padding: "12px 20px", borderRadius: "12px", backgroundColor: "#fff", border: "1px solid #ff3399", color: "#ff3399", fontWeight: "700", cursor: "pointer", marginBottom: "10px" },
  totalSection: { textAlign: "right" },
  checkoutBtn: { padding: "12px 20px", backgroundColor: "#ff3399", color: "#fff", border: "none", borderRadius: "12px", fontSize: "16px", fontWeight: "700", cursor: "pointer", marginTop: "10px" },
};

export default Cart;
