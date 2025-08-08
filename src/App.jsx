import React from "react";
import ProductCard from "./components/ProductCard";
import productImage1 from "./assets/product1.jpg";
import productImage2 from "./assets/product2.jpg";

const products = [
  {
    image: productImage1,
    name: "Premium T-Shirt",
    price: 29.99,
    variants: ["Small", "Medium", "Large", "XL"],
    inStock: true,
  },
  {
    image: productImage2,
    name: "Classic Hoodie",
    price: 49.99,
    variants: ["S", "M", "L"],
    inStock: false,
  },
];

export default function App() {
  return (
    <main
      style={{
        padding: "3rem 2rem",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        minHeight: "100vh",
        gap: "2rem",
        flexWrap: "wrap",
        backgroundColor: "#f9fafb",
      }}
    >
      {products.map((product, index) => (
        <ProductCard key={index} product={product} />
      ))}
    </main>
  );
}
