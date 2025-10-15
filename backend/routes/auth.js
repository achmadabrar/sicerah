const express = require("express");
const { login, register, getUsers, getUserById, updateUser } = require("../controllers/authController");
const router = express.Router();

//auth
router.post("/login", login);
router.post("/register", register); 

//users
router.get("/users", getUsers);
router.get("/users/:id", getUserById);
router.put("/users/:id", updateUser);

module.exports = router;
