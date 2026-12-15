import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import UserContext from "../../context/user/UserContext";

const AdminRoute = ({ children }) => {
  const { token, role } = useContext(UserContext);
  if (!token) return <Navigate to="/admin/login" replace />;
  if (role !== "admin") return <Navigate to="/" replace />;
  return children;
};

export default AdminRoute;
