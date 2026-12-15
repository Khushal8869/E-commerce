import { Router } from "express";
import UserController from "../controller/user.controller.js";
import { verifyToken, verifyAdmin } from "../middleware/auth.middleware.js";

const userRouter = Router();

//register user
userRouter.post("/register", UserController.register);

//login user
userRouter.post("/login", UserController.login);

//logout

//delete user account
userRouter.delete("/delete-user/:id", verifyToken, UserController.deleteUser);

//update user
userRouter.patch("/update-user/:id", verifyToken, UserController.updateUser);

//get profile
userRouter.get("/getoneuser/:id", verifyToken, UserController.profile);

//get all users
userRouter.get("/getallusers", verifyToken, verifyAdmin, UserController.getAllUsers);

export default userRouter;
