import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="card card-modern h-100">
      <img src={product.image || "https://via.placeholder.com/400x250"} className="card-img-top" alt={product.title} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{product.title}</h5>
        <p className="muted-small mb-2">{product.category || "Category"}</p>
        <p className="card-text flex-grow-1">{product.description || "Short product description goes here."}</p>
        <div className="d-flex justify-content-between align-items-center mt-3">
          <div className="fw-bold">${product.price || "0.00"}</div>
          <button className="btn btn-sm btn-primary btn-rounded">Add to cart</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
