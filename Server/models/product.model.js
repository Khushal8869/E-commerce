import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String, required: true },
    image: { type: String, default: "https://via.placeholder.com/400x250" },
    category: { type: String, default: "" },
  },
  {
    timestamps: true,
  },
);

const Product = mongoose.model("product", productSchema);

export default Product;
