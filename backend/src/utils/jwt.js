const jwt = require("jsonwebtoken")

const singToken = (payload) => 
    jwt.sing(payload, process.env.JWT_SECRET,{
        expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    });

const verifyToken = (token) => jwt.verify(token, process.env.JWT_SECRET);

module.exports = {singToken, verifyToken};