import React from "react";
import ProductCard from "../components/ProductCard.jsx";

const sampleProducts = [
  { title: "Classic Watch", price: "129.99", category: "Accessories", description: "Elegant watch with leather strap." },
  { title: "Running Shoes", price: "89.99", category: "Footwear", description: "Lightweight and comfortable." },
  { title: "Bluetooth Headset", price: "59.99", category: "Electronics", description: "Clear sound and long battery life." },
  { title: "Designer T-Shirt", price: "29.99", category: "Clothing", description: "Soft cotton, modern fit." },
];

const Home = () => {
  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Featured Products</h2>
        <small className="muted-small">Discover curated picks for you</small>
      </div>

      <div className="row g-3">
        {sampleProducts.map((p, i) => (
          <div className="col-12 col-sm-6 col-md-3" key={i}>
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
