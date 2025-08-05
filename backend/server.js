const express = require("express");
const { connectDB } = require("./utils/connectDb");
const cors = require("cors");
const { User } = require("./models/user");
const { Role } = require("./models/roles");
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB();

app.post("/create-role", async (req, res) => {
  const { roleName } = req.body;
  const createdRole = await Role.create({ role: roleName });
  res.json({ success: true, message: "Role Created", data: createdRole });
});

app.get("/users-list", async (req, res) => {
  const data = await User.find();
  res.json({ success: true, data });
});

app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const findUser = await User.find({ username, password });
  res.json({ success: true, data: findUser[0] });
});

app.put("/edit-user", async (req, res) => {
  const { username, dob, role, password, userId } = req.body;
  const editedUSer = await User.updateOne(
    { _id: userId },
    { username, role, dob, password }
  );
  res.json({ success: true, data: editedUSer });
});

app.post("/delete-user", async (req, res) => {
  const { userId } = req.body;
  const deletedUser = await User.deleteOne({ _id: userId });
  res.json({ success: true, message: "Deleted", data: deletedUser });
});

app.post("/register", async (req, res) => {
  const { username, password, dob, role } = req.body;
  const user = await User.create({ username, password, dob, role });
  const savedUser = await user.save();
  res.json({ success: true, data: savedUser });
});

app.listen(3000, () => console.log("Server running in 3000 port"));
