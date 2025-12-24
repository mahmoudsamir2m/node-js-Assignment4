const express = require("express");
const userRoutes = require("./users/user.controller");

const app = express();
app.use(express.json());

app.use("/user", userRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
