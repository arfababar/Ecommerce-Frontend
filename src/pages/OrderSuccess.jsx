import React from "react";
import { useNavigate } from "react-router-dom";

function OrderSuccess() {
  const navigate = useNavigate();

  const handleContinue = () => {
    navigate("/"); // go back to landing page
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🎉 Order Placed Successfully!</h1>
        <p style={styles.message}>
          Thank you for your purchase. Your order is being processed.
        </p>
        <button style={styles.button} onClick={handleContinue}>
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "80vh",
    padding: "20px",
  },
  card: {
    textAlign: "center",
    padding: "40px",
    borderRadius: "20px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
    maxWidth: "400px",
    width: "100%",
    backgroundColor: "#fff0f6",
  },
  title: {
    fontSize: "28px",
    color: "#ff3399",
    marginBottom: "15px",
  },
  message: {
    fontSize: "16px",
    marginBottom: "25px",
    color: "#555",
  },
  button: {
    padding: "12px 25px",
    fontSize: "16px",
    fontWeight: "700",
    borderRadius: "12px",
    border: "none",
    backgroundColor: "#ff3399",
    color: "#fff",
    cursor: "pointer",
  },
};

export default OrderSuccess;
