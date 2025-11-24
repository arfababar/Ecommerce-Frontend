import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Checkout() {
  const { cartItems, setCartItems } = useContext(CartContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handlePlaceOrder = () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.address) {
      alert("Please fill in all fields");
      return;
    }

    setCartItems([]); // clear cart
    navigate("/order-success"); // go to success page
  };

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Checkout</h1>

      {cartItems.length === 0 ? (
        <p style={styles.empty}>Your cart is empty!</p>
      ) : (
        <div style={styles.content}>
          <div style={styles.cartSummary}>
            <h2>Order Summary</h2>
            {cartItems.map((item) => (
              <div key={`${item.id}-${item.size}`} style={styles.cartItem}>
                <img src={item.image} alt={item.name} style={styles.image} />
                <div>
                  <p style={styles.name}>{item.name}</p>
                  <p>Size: {item.size}</p>
                  <p>
                    {item.quantity} × ${item.price} = ${item.quantity * item.price}
                  </p>
                </div>
              </div>
            ))}
            <h3 style={styles.total}>Total: ${total}</h3>
          </div>

          <div style={styles.form}>
            <h2>Billing Details</h2>
            <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} style={styles.input} />
            <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} style={styles.input} />
            <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} style={styles.input} />
            <textarea name="address" placeholder="Delivery Address" value={formData.address} onChange={handleChange} style={styles.textarea} />

            <p style={styles.paymentNote}><strong>Payment Method:</strong> Cash on Delivery</p>

            <button style={styles.placeOrder} onClick={handlePlaceOrder}>Place Order</button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { padding: "40px 20px" },
  title: { textAlign: "center", fontSize: "28px", fontWeight: "700", color: "#ff3399", marginBottom: "30px" },
  empty: { textAlign: "center", fontSize: "18px", color: "#555" },
  content: { display: "flex", gap: "40px", flexWrap: "wrap", justifyContent: "center" },
  cartSummary: { flex: "1", minWidth: "280px", padding: "20px", borderRadius: "15px", boxShadow: "0 4px 12px rgba(0,0,0,0.05)", backgroundColor: "#fff0f6" },
  cartItem: { display: "flex", gap: "15px", marginBottom: "15px" },
  image: { width: "70px", height: "70px", objectFit: "cover", borderRadius: "10px" },
  name: { fontWeight: "600", marginBottom: "5px" },
  total: { textAlign: "right", fontSize: "18px", fontWeight: "700", marginTop: "10px", color: "#ff3399" },
  form: { flex: "1", minWidth: "280px", padding: "20px", borderRadius: "15px", boxShadow: "0 4px 12px rgba(0,0,0,0.05)", backgroundColor: "#fff", display: "flex", flexDirection: "column", gap: "15px" },
  input: { padding: "10px", borderRadius: "10px", border: "1px solid #ccc", fontSize: "16px" },
  textarea: { padding: "10px", borderRadius: "10px", border: "1px solid #ccc", fontSize: "16px", resize: "vertical", minHeight: "80px" },
  paymentNote: { fontSize: "16px", fontWeight: "500", marginTop: "10px" },
  placeOrder: { padding: "12px", borderRadius: "12px", backgroundColor: "#ff3399", color: "#fff", fontWeight: "700", fontSize: "16px", cursor: "pointer", border: "none" },

  // Media Queries
  '@media(max-width: 768px)': {
    content: { flexDirection: "column", gap: "20px" },
    cartSummary: { minWidth: "100%" },
    form: { minWidth: "100%" },
  },
};

export default Checkout;
