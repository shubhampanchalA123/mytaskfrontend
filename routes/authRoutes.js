const router = require('express').Router();
const authController = require("../controllers/authController");
const authMiddleware = require('../middlewares/authMiddleware');

const { register, login, getLoggedInUser } = authController;

router.post("/register", register);
router.post("/login", login);
router.get("/user", authMiddleware, getLoggedInUser);

module.exports = router;