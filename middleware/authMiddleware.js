const jwt = require("jsonwebtoken");
const BlacklistedToken = require("../models/BlacklistedToken");

const authMiddleware = async (req, res, next) => {
    try {
        const token = req.headers.authorization;

        if (!token || !token.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Access denied. Please login first."
            });
        }

        const actualToken = token.split(" ")[1];

        const decoded = jwt.verify(
            actualToken,
            process.env.JWT_SECRET
        );

        const blacklisted = await BlacklistedToken.findOne({
            token: actualToken
        });

        if (blacklisted) {
            return res.status(401).json({
                message: "You are logged out. Please login again."
            });
        }

        req.user = decoded;
        req.token = actualToken;

        next();

    } catch (error) {
        res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

module.exports = authMiddleware;