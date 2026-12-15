import Admin from "../models/admin.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const AdminController = {
  login: async (req, res) => {
    try {
      const { email, password } = req.body;
      const admin = await Admin.findOne({ email });
      if (!admin) return res.status(400).json({ message: "Admin not exists" });

      const isValid = await bcrypt.compare(password, admin.password);
      if (!isValid) return res.status(400).json({ message: "Password doesn't match" });

      const token = jwt.sign({ id: admin._id, role: "admin" }, process.env.JWT_SECRET || "secret", { expiresIn: "1d" });

      const adminObj = admin.toObject();
      delete adminObj.password;

      return res.status(200).json({ message: "Login Success", token, admin: adminObj });
    } catch (error) {
      return res.status(500).json({ message: "Something Went Wrong!!" });
    }
  },
};

export default AdminController;
