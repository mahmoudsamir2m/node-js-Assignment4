const express = require("express");
const router = express.Router();
const userService = require("./user.service");

// POST /user/addUser
router.post("/addUser", (req, res) => {
  const user = userService.addUser(req.body);
  if (!user) {
    return res.status(400).json({ message: "Email already exists" });
  }
  res.status(201).json(user);
});

// PATCH /user/:id
router.patch("/updateUser/:id", (req, res) => {
  const result = userService.updateUser(req.params.id, req.body);

  if (result === "EMAIL_EXISTS") {
    return res.status(400).json({ message: "Email already exists" });
  }
  if (!result) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(result);
});

// DELETE /user/:id
router.delete("/deleteUser/:id", (req, res) => {
  const deleted = userService.deleteUser(req.params.id);
  if (!deleted) {
    return res.status(404).json({ message: "User not found" });
  }
  res.json({ message: "User deleted successfully" });
});

// GET /user
router.get("/getAllUsers", (req, res) => {
  res.json(userService.getAllUsers());
});

// GET /user/getUserByName?name=
router.get("/getUserByName", (req, res) => {
  const user = userService.getUserByName(req.query.name);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.json(user);
});

// GET /user/getUsersByAge?minAge=
router.get("/getUsersByAge", (req, res) => {
  const users = userService.filterByAge(Number(req.query.minAge));
  res.json(users);
});

// GET /user/:id
router.get("/getUserById/:id", (req, res) => {
  const user = userService.getUserById(req.params.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.json(user);
});

module.exports = router;
