import dotenv from "dotenv";
import app from "./app";
import connectDB from "./config/database";

// Load environment variables
dotenv.config();

const PORT = process.env.PORT || 6000;

// Start server after MongoDB connection
const startServer = async () => {
  try {
    // Connect to MongoDB (non-blocking - server will start even if this fails)
    connectDB().catch((error) => {
      console.error("MongoDB connection failed, but server will continue:", error);
    });
    
    // Start the server
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
      console.log(`📝 Test endpoint: http://localhost:${PORT}/test`);
      console.log(`🔐 Auth endpoints: http://localhost:${PORT}/api/auth`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
