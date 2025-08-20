import React from "react";
import { useSelector } from "react-redux";

function CartPage() {
  const cartItems = useSelector((state) => state.cart.items);

  return (
    <div
      className="cart-page"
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
        🛒 Your Shopping Cart
      </h2>
      {cartItems.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            color: "#888",
            fontSize: "1.2rem",
            marginTop: 48,
          }}
        >
          Your cart is empty.
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "32px",
            justifyContent: "center",
          }}
        >
          {cartItems.map((item) => (
            <div
              key={item.id}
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
                src={item.img}
                alt={item.name}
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
                {item.name}
              </h4>
              <div
                style={{
                  color: "#222",
                  fontWeight: 600,
                  fontSize: "1.1rem",
                  marginBottom: 8,
                }}
              >
                Rs. {item.price}
              </div>
              <div
                style={{ fontSize: "1rem", color: "#555", marginBottom: 12 }}
              >
                Quantity:{" "}
                <span style={{ fontWeight: 600 }}>{item.quantity}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CartPage;
