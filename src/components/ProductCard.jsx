import React from "react";
import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <div style={styles.card}>
      <img src={product.image} alt={product.name} style={styles.image} />
      <h3 style={styles.title}>{product.name}</h3>
      <p style={styles.price}>${product.price}</p>
      <button
        style={styles.viewButton}
        onClick={() => navigate(`/product/${product.id}`)}
      >
        View Product
      </button>
    </div>
  );
}

const styles = {
  card: {
    width: "220px",
    borderRadius: "20px", // softer corners
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)", // soft shadow
    padding: "15px",
    textAlign: "center",
    transition: "transform 0.3s, box-shadow 0.3s",
    cursor: "pointer",
  },
  image: {
    width: "100%",
    height: "220px",
    borderRadius: "15px",
    objectFit: "cover",
    marginBottom: "10px",
    transition: "transform 0.3s",
  },
  title: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#333",
    marginBottom: "5px",
  },
  price: {
    fontSize: "14px",
    color: "#ff3399",
    fontWeight: "bold",
    marginBottom: "10px",
  },
  viewButton: {
    padding: "8px 0",
    borderRadius: "12px",
    fontWeight: "bold",
    cursor: "pointer",
    backgroundColor: "#ff3399",
    color: "#fff",
    border: "none",
    width: "100%",
    transition: "background-color 0.3s, transform 0.2s",
  },
};

// Add hover effect with inline styles (React)  
styles.card[':hover'] = {
  transform: "translateY(-5px)",
  boxShadow: "0 12px 25px rgba(0,0,0,0.15)",
};

styles.image[':hover'] = {
  transform: "scale(1.05)",
};

styles.viewButton[':hover'] = {
  backgroundColor: "#ff66aa",
};

export default ProductCard;
