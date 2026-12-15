import React from "react";

const Cart = () => {
  return (
    <div className="container mt-4">
      <div className="card card-modern p-3">
        <div className="card-body">
          <h4>Your Cart is empty</h4>
          <p className="muted-small">Add products to your cart to see them here.</p>
        </div>
      </div>
    </div>
  );
};

export default Cart;
