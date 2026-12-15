import React, { useState } from "react";
import apiInstance from "../../api/apiInstance";
import { toast } from "react-toastify";

const SignUp = () => {
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { password, confirmPassword } = user;

    if (password !== confirmPassword) {
      return toast.error("Password And Confirm Password Do Not Match!!");
    }

    setLoading(true);
    try {
      const { name, email, password } = user;
      await apiInstance.post("/api/user/register", {
        name,
        email,
        password,
      });
      toast.success("Registration completed successfully");
      setUser({});
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card card-modern mt-5 p-3 fade-in">
            <div className="card-body">
              <h3 className="mb-3 brand">Create an account</h3>
              <p className="muted-small">Join our store to manage orders and checkout faster.</p>
              <form method="post" onSubmit={handleSubmit} className="mt-3">
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    onChange={handleChange}
                    value={user.name || ""}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email address</label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    onChange={handleChange}
                    value={user.email || ""}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    name="password"
                    onChange={handleChange}
                    value={user.password || ""}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Confirm Password</label>
                  <input
                    type="password"
                    className="form-control"
                    name="confirmPassword"
                    onChange={handleChange}
                    value={user.confirmPassword || ""}
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-rounded w-100">
                  {loading ? (
                    <span className="spinner-border spinner-border-sm loading-spinner" role="status" />
                  ) : (
                    "Create Account"
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
