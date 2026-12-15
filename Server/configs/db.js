import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

const db = async () => {
  const mongoUrl = process.env.MONGOOSE_URL;
  try {
    if (mongoUrl) {
      try {
        await mongoose.connect(mongoUrl);
        console.log("Connected to MongoDB via MONGOOSE_URL");
        return;
      } catch (err) {
        console.log("Failed to connect with MONGOOSE_URL, falling back to in-memory DB:", err.message);
      }
    }

    // start in-memory server for local testing
    const mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri();
    await mongoose.connect(uri);
    console.log("Connected to in-memory MongoDB");
  } catch (error) {
    console.log("MongoDB connect error:", error.message);
    throw error;
  }
};

export default db;
