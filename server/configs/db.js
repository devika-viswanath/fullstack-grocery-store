import mongoose from "mongoose";

const connectDB = async () => {
  try {
    mongoose.connection.on("connected", () => {
      console.log("Database Connected");
    });
    
    mongoose.connection.on("error", (error) => {
      console.error("Database connection error:", error);
    });
    
    mongoose.connection.on("disconnected", () => {
      console.log("Database disconnected");
    });

    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
      socketTimeoutMS: 45000 // Close sockets after 45s of inactivity
    });
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
};


export default connectDB; 