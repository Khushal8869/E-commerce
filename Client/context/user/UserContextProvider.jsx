import { useState, useEffect } from "react";
import UserContext from "./UserContext";
import apiInstance from "../../api/apiInstance";

const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem("token") || null);
  const [role, setRole] = useState(() => localStorage.getItem("role") || null);

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [token]);

  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
    else localStorage.removeItem("user");
  }, [user]);

  useEffect(() => {
    if (role) localStorage.setItem("role", role);
    else localStorage.removeItem("role");
  }, [role]);

  const loginUser = async (email, password) => {
    const res = await apiInstance.post("/api/user/login", { email, password });
    const { token: t, user: u } = res.data;
    setToken(t);
    setUser(u);
    setRole(u.role || "user");
    return res.data;
  };

  const loginAdmin = async (email, password) => {
    const res = await apiInstance.post("/api/admin/login", { email, password });
    const { token: t, admin: a } = res.data;
    setToken(t);
    setUser(a);
    setRole("admin");
    return res.data;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setRole(null);
  };

  const value = { user, token, role, loginUser, loginAdmin, logout };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export default UserContextProvider;
