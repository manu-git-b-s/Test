import mongoose, { Schema } from "mongoose";

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: String, ref: "role" },
  dob: { type: String, required: true },
});

export const User = mongoose.model("User", userSchema);
