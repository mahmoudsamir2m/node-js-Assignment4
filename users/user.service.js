const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../users.json");

function readUsers() {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function writeUsers(users) {
  fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
}

// Add User
function addUser(userData) {
  const users = readUsers();

  const exists = users.find((u) => u.email === userData.email);
  if (exists) return null;
  const id = (users.length + 1).toString();
  const newUser = {
    id,
    ...userData,
  };

  users.push(newUser);
  writeUsers(users);
  return newUser;
}

// Update User
function updateUser(id, data) {
  const users = readUsers();
  const user = users.find((u) => u.id === id);
  if (!user) return null;

  if (data.email) {
    const emailExists = users.find(
      (u) => u.email === data.email && u.id !== id
    );
    if (emailExists) return "EMAIL_EXISTS";
  }

  Object.assign(user, data);
  writeUsers(users);
  return user;
}

// Delete User
function deleteUser(id) {
  const users = readUsers();
  const newUsers = users.filter((u) => u.id !== id);
  if (users.length === newUsers.length) return false;

  writeUsers(newUsers);
  return true;
}

// Getters
function getAllUsers() {
  return readUsers();
}

function getUserById(id) {
  return readUsers().find((u) => u.id === id);
}

function getUserByName(name) {
  return readUsers().find((u) => u.name === name);
}

function filterByAge(minAge) {
  return readUsers().filter((u) => u.age >= minAge);
}

module.exports = {
  addUser,
  updateUser,
  deleteUser,
  getAllUsers,
  getUserById,
  getUserByName,
  filterByAge,
};
