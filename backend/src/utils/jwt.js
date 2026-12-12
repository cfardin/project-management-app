// const jwt = require("jsonwebtoken")

// const singToken = (payload) => 
//     jwt.sing(payload, process.env.JWT_SECRET,{
//         expiresIn: process.env.JWT_EXPIRES_IN || "7d",
//     });

// const verifyToken = (token) => jwt.verify(token, process.env.JWT_SECRET);

// module.exports = {singToken, verifyToken};

require("dotenv").config();
const jwt = require("jsonwebtoken");

const SECRET = process.env.JWT_SECRET;
const EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";

const signToken = (user) =>
  jwt.sign({ id: user.id, email: user.email, name: user.name }, SECRET, {
    expiresIn: EXPIRES_IN,
  });

const verifyToken = (token) => jwt.verify(token, SECRET);

module.exports = { signToken, verifyToken };