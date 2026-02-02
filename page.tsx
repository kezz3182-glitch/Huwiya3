"use client";

import Link from "next/link";
import AboutSection from "./components/AboutSection";

const products = [
  {
    id: 1,
    name: "Huwiya Basic Hoodie – Black",
    price: "600 EGP",
    color: "#111111",
    image: "/products/1.jpg",
  },
  {
    id: 7,
    name: "Huwiya Basic Hoodie – White",
    price: "600 EGP",
    color: "#ffffff",
    image: "/products/7.jpg",
  },
  {
    id: 11,
    name: "Huwiya Basic Hoodie – Blue Gray",
    price: "600 EGP",
    color: "#7b8a9b",
    image: "/products/11.jpg",
  },
];

export default function HomePage() {
  return (
    <main style={{ padding: "40px 20px", fontFamily: "Inter, sans-serif" }}>
      
      {/* Hero */}
      <section
        style={{
          textAlign: "center",
          marginBottom: "80px",
        }}
      >
        <p style={{ color: "#777", marginBottom: "8px" }}>
          Made in Egypt
        </p>
        <h1 style={{ fontSize: "40px", fontWeight: 700 }}>
          Huwiya
        </h1>
        <p
          style={{
            fontSize: "18px",
            color: "#555",
            marginTop: "12px",
          }}
        >
          Clothes that tell your story.
        </p>
      </section>

      {/* Products */}
      <section
        id="products"
        style={{
          display: "flex",
          gap: "24px",
          flexWrap: "wrap",
          justifyContent: "center",
          marginBottom: "120px",
        }}
      >
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            style={{
              textDecoration: "none",
              color: "#111",
              width: "300px",
            }}
          >
            <div
              style={{
                border: "1px solid #e5e5e5",
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                transition: "transform 0.3s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "translateY(-6px)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "translateY(0)")
              }
            >
              {/* Image */}
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: "100%",
                  height: "340px",
                  objectFit: "cover",
                }}
              />

              {/* Content */}
              <div style={{ padding: "18px" }}>
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: 600,
                    marginBottom: "8px",
                  }}
                >
                  {product.name}
                </h3>

                <p
                  style={{
                    fontWeight: 700,
                    marginBottom: "10px",
                  }}
                >
                  {product.price}
                </p>

                {/* Color */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "14px",
                  }}
                >
                  <span style={{ fontSize: "14px" }}>Color</span>
                  <div
                    style={{
                      width: "18px",
                      height: "18px",
                      borderRadius: "50%",
                      background: product.color,
                      border: "1px solid #ccc",
                    }}
                  />
                </div>

                {/* Button */}
                <button
                  style={{
                    width: "100%",
                    padding: "12px",
                    background: "#111",
                    color: "#fff",
                    borderRadius: "10px",
                    fontWeight: 600,
                    border: "none",
                    cursor: "pointer",
                    transition: "background 0.3s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "#333")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "#111")
                  }
                >
                  View Product
                </button>
              </div>
            </div>
          </Link>
        ))}
      </section>

      {/* About Section Component */}
      <AboutSection />

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid #e5e5e5",
          paddingTop: "40px",
          textAlign: "center",
          color: "#555",
        }}
      >
        <p>© 2026 Huwiya. All rights reserved.</p>
        <p style={{ marginTop: "8px" }}>
          Designed & crafted in Egypt
        </p>
      </footer>
    </main>
  );
}