import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import apiInstance from "../../api/apiInstance";
import { toast } from "react-toastify";

const AdminProductEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      try {
        const res = await apiInstance.get(`/api/product/${id}`);
        setForm(res.data.product || {});
      } catch (error) {
        console.error(error);
      }
    };
    load();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (id) {
        await apiInstance.patch(`/api/product/${id}`, form);
        toast.success("Product updated");
      } else {
        await apiInstance.post(`/api/product`, form);
        toast.success("Product created");
      }
      navigate("/admin/products");
    } catch (error) {
      console.error(error);
      toast.error("Save failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="card card-modern p-3">
        <div className="card-body">
          <h4 className="mb-3">{id ? "Edit Product" : "Add Product"}</h4>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Title</label>
              <input name="title" className="form-control" value={form.title || ""} onChange={handleChange} />
            </div>
            <div className="mb-3">
              <label className="form-label">Price</label>
              <input name="price" type="number" min="0" step="0.01" className="form-control" value={form.price || ""} onChange={handleChange} />
            </div>
            <div className="mb-3">
              <label className="form-label">Category</label>
              <input name="category" className="form-control" value={form.category || ""} onChange={handleChange} />
            </div>
            <div className="mb-3">
              <label className="form-label">Image URL</label>
              <input name="image" className="form-control" value={form.image || ""} onChange={handleChange} />
            </div>
            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea name="description" className="form-control" value={form.description || ""} onChange={handleChange} />
            </div>
            <button className="btn btn-primary btn-rounded" type="submit">{loading ? "Saving..." : "Save"}</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminProductEdit;
