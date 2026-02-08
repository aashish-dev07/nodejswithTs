import mongoose from "mongoose";

const connectDB = async (): Promise<void> => {
  try {
    const mongoURI = process.env.MONGODB_URI;

    if (!mongoURI) {
      console.warn("⚠️  MONGODB_URI is not defined in environment variables");
      console.warn("⚠️  Server will start but database operations will fail");
      return;
    }

    await mongoose.connect(mongoURI);
    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    console.warn("⚠️  Server will start but database operations will fail");
    // Don't exit - allow server to start even if DB connection fails
    // This helps with debugging and allows API to respond
  }
};

export default connectDB;

