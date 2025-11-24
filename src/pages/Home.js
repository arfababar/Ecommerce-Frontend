import { useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

function Home() {
 
  const navigate = useNavigate();

  const viewProduct = (product) => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div>
      <h1 style={styles.title}>Best Sellers</h1>
      <div style={styles.grid}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={() => viewProduct(product)}
            buyNow={() => viewProduct(product)}
          />
        ))}
      </div>
    </div>
  );
}

const styles = {
  title: {
    textAlign: "center",
    marginTop: "20px",
    fontSize: "28px",
    fontWeight: "bold",
    color: "#ff3399",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "25px",
    padding: "20px 50px",
    justifyItems: "center",
  },
};

export default Home;
