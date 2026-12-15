import { Router } from "express";
import AdminController from "../controller/admin.controller.js";
import { verifyToken, verifyAdmin } from "../middleware/auth.middleware.js";

const adimnRouter = Router();

// Admin login
adimnRouter.post("/login", AdminController.login);

// Example protected admin route
adimnRouter.get("/dashboard", verifyToken, verifyAdmin, (req, res) => {
	return res.status(200).json({ message: "Welcome to admin dashboard" });
});

export default adimnRouter;
