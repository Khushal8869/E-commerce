import Product from "../models/product.model.js";

const productController = {
  createProduct: async (req, res) => {
    try {
      const data = await Product.create({
        ...req.body,
        price: Number(req.body.price),
      });
      return res.status(200).json({ message: "Created Successfully...", product: data });
    } catch (error) {
      console.log(error.message);
      return res.status(500).json({ message: error.message });
    }
  },
  getAllProduct: async (req, res) => {
    try {
      const data = await Product.find({});
      return res.status(200).json({ message: "All Product Successfully...", products: data });
    } catch (error) {
      console.log(error.message);
      return res.status(500).json({ message: error.message });
    }
  },
  getProduct: async (req, res) => {
    try {
      const { id } = req.params;
      const data = await Product.findById(id);
      if (!data) return res.status(404).json({ message: "Product not found" });
      return res.status(200).json({ message: "Product fetched", product: data });
    } catch (error) {
      console.log(error.message);
      return res.status(500).json({ message: error.message });
    }
  },
  deleteProduct: async (req, res) => {
    try {
      const { id } = req.params;
      const product = await Product.findByIdAndDelete(id, req.body, {
        new: true,
      });
      return res.status(200).json({ message: "Product Deleted...", product });
    } catch (error) {
      console.log(error.message);
      return res.status(500).json({ message: error.message });
    }
  },
  updateProduct: async (req, res) => {
    try {
      const { id } = req.params;
      const update = { ...req.body };

      if (update.price !== undefined) {
        update.price = Number(update.price);
      }

      const product = await Product.findByIdAndUpdate(id, update, {
        new: true,
        runValidators: true,
      });
      return res.status(200).json({ message: "Product Update...", product });
    } catch (error) {
      console.log(error.message);
      return res.status(500).json({ message: error.message });
    }
  },
};

export default productController;
