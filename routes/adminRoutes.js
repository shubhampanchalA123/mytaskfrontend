const router = require('express').Router();
const { getEmployees, updateStatus, updateEmployee } = require("../controllers/adminController");
const authMiddleware = require('../middlewares/authMiddleware');

// Middleware to check for admin role
const adminMiddleware = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied. Admins only.' });
    }
    next();
};

// All routes in this file are protected and for admins only
router.use(authMiddleware, adminMiddleware);

router.get("/employees", getEmployees);
router.put("/status/:id", updateStatus);
router.put("/update/:id", updateEmployee);

module.exports = router;