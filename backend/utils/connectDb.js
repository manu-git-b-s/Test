import mongoose from "mongoose";

export const connectDB = async () => {
  const conn = await mongoose.connect("mongodb://localhost:27017/techkay");
  console.log("Database connected suucessFully");
};
