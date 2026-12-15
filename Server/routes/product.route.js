import { Router } from "express";
import productController from "../controller/product.controller.js";
import Product from "../models/product.model.js";
import { verifyToken, verifyAdmin } from "../middleware/auth.middleware.js";

const productRouter = Router();

// create product (admin only)
productRouter.post("/", verifyToken, verifyAdmin, productController.createProduct);

//delete product (admin only)
productRouter.delete("/:id", verifyToken, verifyAdmin, productController.deleteProduct);

//update product (admin only)
productRouter.patch("/:id", verifyToken, verifyAdmin, productController.updateProduct);

//get product (public)
productRouter.get("/:id", productController.getProduct);

//get all products (public)
productRouter.get("/", async (req, res) => {
	try {
		const data = await Product.find({});
		return res.status(200).json({ message: "All Product Successfully...", products: data });
	} catch (error) {
		console.error(error);
		return res.status(500).json({ message: error.message });
	}
});

export default productRouter;
