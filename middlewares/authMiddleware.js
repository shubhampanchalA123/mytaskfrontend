const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
    const tokenStr = req.header("x-auth-token") || req.header("Authorization");
    const token = tokenStr ? tokenStr.replace("Bearer ", "") : null;

    if (!token) {
        return res.status(401).json({ message: "No token, authorization denied" });
    }

    try {
        const decoded = jwt.verify(token, "jwtSecret"); // In a real app, use a secret from environment variables
        req.user = decoded.user;
        next();
    } catch (err) {
        res.status(401).json({ message: "Token is not valid" });
    }
}

module.exports = authMiddleware;
