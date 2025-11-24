import React, { useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import products from "../data/products";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === parseInt(id));

  const { addToCart } = useContext(CartContext);
  const [selectedSize, setSelectedSize] = useState(null);

  const sizes = [36, 37, 38, 39, 40];

  if (!product) {
    return <h2>Product not found</h2>;
  }

  return (
    <div style={styles.container}>
      <img src={product.image} alt={product.name} style={styles.image} />

      <div style={styles.info}>
        <h2 style={styles.title}>{product.name}</h2>
        <p style={styles.price}>${product.price}</p>
        <p style={styles.description}>{product.description}</p>

        <h4 style={styles.sizeLabel}>Select Size:</h4>
        <div style={styles.sizes}>
          {sizes.map((size) => (
            <div
              key={size}
              style={{
                ...styles.sizeBox,
                backgroundColor: selectedSize === size ? "#ff3399" : "#fff",
                color: selectedSize === size ? "#fff" : "#333",
              }}
              onClick={() => setSelectedSize(size)}
            >
              {size}
            </div>
          ))}
        </div>

        <div style={styles.buttons}>
          {/* Add to Cart stays on page */}
          <button
            style={{ ...styles.button, backgroundColor: "#ff3399" }}
            onClick={() => {
              if (selectedSize) {
                addToCart(product, selectedSize);
              }
            }}
            disabled={!selectedSize}
          >
            Add to Cart
          </button>

          {/* Buy Now navigates to checkout */}
          <button
            style={{
              ...styles.button,
              backgroundColor: "#fff",
              color: "#ff3399",
              border: "1px solid #ff3399",
            }}
            onClick={() => {
              if (selectedSize) {
                addToCart(product, selectedSize);
                navigate("/checkout");
              }
            }}
            disabled={!selectedSize}
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexWrap: "wrap",
    padding: "40px 60px",
    gap: "50px",
    justifyContent: "center",
  },
  image: {
    width: "350px",
    height: "400px",
    objectFit: "cover",
    borderRadius: "20px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
  },
  info: {
    maxWidth: "400px",
  },
  title: {
    fontSize: "26px",
    fontWeight: "700",
    marginBottom: "10px",
  },
  price: {
    fontSize: "22px",
    fontWeight: "bold",
    color: "#ff3399",
    marginBottom: "10px",
  },
  description: {
    fontSize: "16px",
    marginBottom: "15px",
    color: "#555",
  },
  sizeLabel: {
    fontSize: "16px",
    marginBottom: "8px",
    fontWeight: "600",
  },
  sizes: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  sizeBox: {
    width: "35px",
    height: "35px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  buttons: {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap",
  },
  button: {
    flex: "1",
    padding: "12px 0",
    borderRadius: "12px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "all 0.2s",
  },
};

export default ProductDetails;
