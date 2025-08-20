import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Snake Plant",
    price: 1200,
    category: "Low Light",
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 2,
    name: "Peace Lily",
    price: 1500,
    category: "Flowering",
    img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 3,
    name: "Spider Plant",
    price: 1000,
    category: "Air Purifying",
    img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 4,
    name: "Aloe Vera",
    price: 1300,
    category: "Succulents",
    img: "https://images.unsplash.com/photo-1465101178521-c1a4c8a0a8b7?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 5,
    name: "ZZ Plant",
    price: 1400,
    category: "Low Light",
    img: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 6,
    name: "Jade Plant",
    price: 1100,
    category: "Succulents",
    img: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 7,
    name: "Monstera Deliciosa",
    price: 1800,
    category: "Air Purifying",
    img: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 8,
    name: "Boston Fern",
    price: 1250,
    category: "Air Purifying",
    img: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 9,
    name: "Pothos",
    price: 1150,
    category: "Low Light",
    img: "https://images.unsplash.com/photo-1465101178521-c1a4c8a0a8b7?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 10,
    name: "African Violet",
    price: 1350,
    category: "Flowering",
    img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
  },
];

const categories = ["Low Light", "Flowering", "Air Purifying", "Succulents"];

function ProductListingPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const isInCart = (id) => cartItems.some((item) => item.id === id);

  const handleAddToCart = (product) => {
    dispatch({ type: "ADD_TO_CART", payload: product });
  };

  return (
    <div
      className="product-listing-page"
      style={{
        minHeight: "80vh",
        background: "linear-gradient(135deg, #e0ffe0 0%, #c3e6cb 100%)",
        padding: "32px 0",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "2.5rem",
          color: "#388e3c",
          marginBottom: 32,
        }}
      >
        🌱 Our Houseplants
      </h2>
      <nav style={{ marginBottom: 32, textAlign: "center" }}>
        <Link
          to="/"
          style={{
            color: "#388e3c",
            fontWeight: 500,
            fontSize: "1.1rem",
            marginRight: 16,
          }}
        >
          Home
        </Link>
        <Link
          to="/cart"
          style={{ color: "#388e3c", fontWeight: 500, fontSize: "1.1rem" }}
        >
          Go to Cart
        </Link>
      </nav>
      {categories.map((cat) => (
        <div key={cat} style={{ marginBottom: 40 }}>
          <h3
            style={{
              color: "#388e3c",
              fontSize: "1.5rem",
              marginBottom: 18,
              textAlign: "center",
              letterSpacing: 1,
            }}
          >
            {cat}
          </h3>
          <div
            style={{
              display: "flex",
              gap: "32px",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {products
              .filter((p) => p.category === cat)
              .map((product) => (
                <div
                  key={product.id}
                  style={{
                    border: "none",
                    borderRadius: 18,
                    padding: 24,
                    width: 260,
                    background: "#fff",
                    boxShadow: "0 4px 24px rgba(56,142,60,0.12)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <img
                    src={product.img}
                    alt={product.name}
                    style={{
                      width: "100%",
                      height: 140,
                      objectFit: "cover",
                      borderRadius: 12,
                      marginBottom: 16,
                    }}
                  />
                  <h4
                    style={{
                      margin: "0 0 8px 0",
                      fontSize: "1.3rem",
                      color: "#388e3c",
                    }}
                  >
                    {product.name}
                  </h4>
                  <div
                    style={{
                      color: "#222",
                      fontWeight: 600,
                      fontSize: "1.1rem",
                      marginBottom: 8,
                    }}
                  >
                    Rs. {product.price}
                  </div>
                  <button
                    style={{
                      marginTop: 12,
                      background: isInCart(product.id) ? "#bbb" : "#388e3c",
                      color: "#fff",
                      border: "none",
                      padding: "10px 24px",
                      borderRadius: 8,
                      fontSize: "1rem",
                      fontWeight: 500,
                      cursor: isInCart(product.id) ? "not-allowed" : "pointer",
                      boxShadow: isInCart(product.id)
                        ? "none"
                        : "0 2px 8px rgba(56,142,60,0.10)",
                      transition: "background 0.2s",
                    }}
                    disabled={isInCart(product.id)}
                    onClick={() => handleAddToCart(product)}
                  >
                    {isInCart(product.id) ? "Added" : "Add to Cart"}
                  </button>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductListingPage;
