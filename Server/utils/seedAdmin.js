import Admin from "../models/admin.model.js";
import bcrypt from "bcryptjs";

const seedAdmin = async () => {
  try {
    const email = process.env.ADMIN_EMAIL || "admin@example.com";
    const password = process.env.ADMIN_PASSWORD || "Admin@123";

    const existing = await Admin.findOne({ email });
    if (existing) {
      console.log("Admin account already exists", email);
      return;
    }

    const hashed = await bcrypt.hash(password, 10);

    await Admin.create({ name: "Admin", email, password: hashed, role: "admin" });
    console.log("Seeded default admin:", email);
  } catch (error) {
    console.log("Error seeding admin:", error.message);
  }
};

export default seedAdmin;
