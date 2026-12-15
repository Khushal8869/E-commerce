import React from "react";
import { Link } from "react-router-dom";

const AdminSidebar = () => {
  return (
    <div className="list-group">
      <Link to="/admin/dashboard" className="list-group-item list-group-item-action">Dashboard</Link>
      <Link to="/admin/products" className="list-group-item list-group-item-action">Products</Link>
      <Link to="/admin/products/add" className="list-group-item list-group-item-action">Add Product</Link>
      <Link to="/admin/users" className="list-group-item list-group-item-action">Users</Link>
      <Link to="/admin/orders" className="list-group-item list-group-item-action">Orders</Link>
      <Link to="/admin/analytics" className="list-group-item list-group-item-action">Analytics</Link>
    </div>
  );
};

export default AdminSidebar;
