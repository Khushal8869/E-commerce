import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const UserController = {
  register: async (req, res) => {
    try {
      req.body.password = await bcrypt.hash(req.body.password, 10);

      const user = await User.create(req.body);

      const userObj = user.toObject();
      delete userObj.password;

      return res.status(200).json({ message: "User Registered Succesfully", user: userObj });
    } catch (error) {
      return res.status(500).json({ message: "Something Went Wrong!!" });
    }
  },
  login: async (req, res) => {
    try {
      const { email, password } = req.body;

      const user = await User.findOne({ email });

      if (!user) return res.status(400).json({ message: "User not exists.." });

      const isValid = await bcrypt.compare(password, user.password);

      if (!isValid)
        return res.status(400).json({ message: "Password doesn't match!!" });

      const token = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET || "secret",
        { expiresIn: "1d" }
      );

      const userObj = user.toObject();
      delete userObj.password;

      return res.status(200).json({ message: "Login Success", token, user: userObj });
    } catch (error) {
      return res.status(500).json({ message: "Something Went Wrong!!" });
    }
  },
  logout: async (req, res) => {
    try {
    } catch (error) {
      return res.status(500).json({ message: "Something Went Wrong!!" });
    }
  },
  deleteUser: async (req, res) => {
    try {
      const { id } = req.params;
      const data = await User.findByIdAndDelete(id, req.body, { new: true });
      return res
        .status(200)
        .json({ message: "User Delete Successfully", data });
    } catch (error) {
      return res.status(500).json({ message: "Something Went Wrong!!" });
    }
  },
  updateUser: async (req, res) => {
    try {
      const { id } = req.params;
      const data = await User.findByIdAndUpdate(id, req.body, { new: true });
      return res
        .status(200)
        .json({ message: "User Update Successfully", user: data });
    } catch (error) {
      return res.status(500).json({ message: "Something Went Wrong!!" });
    }
  },
  profile: async (req, res) => {
    try {
      const { id } = req.params;
      const data = await User.findById(id);
      return res.status(200).json({ message: "success", data });
    } catch (error) {
      return res.status(500).json({ message: "Something Went Wrong!!" });
    }
  },
  getAllUsers: async (req, res) => {
    try {
      const search = req.query.search || "";
      const page = req.query.page || 1;
      const limit = req.query.limit || 5;
      const sort = req.query.sort || "";
      const skip = (page - 1) * limit;

      let sortValue = 1;
      if (sort === "D" || sort === "d") {
        sortValue = -1;
      }
      const data = await User.find({ name: { $regex: search, $options: "i" } })
        .skip(skip)
        .limit(limit)
        .sort({ name: sortValue });
      return res.status(200).json({ message: "success", data });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  },
};
export default UserController;
