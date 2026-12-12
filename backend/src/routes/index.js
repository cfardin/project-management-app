const express = require("express")
const authRoutes = require("./authRoutes");
const boardRoutes = require("./boardRoutes");
const userRoutes = require("./userRoutes");

const router = express.Router();

console.log(typeof authRoutes, typeof boardRoutes, typeof userRoutes);

router.get("/health", (_req, res) => res.json({ status : "ok" }));
router.use("/auth", authRoutes);
router.use("/boards", boardRoutes);
router.use("/user", userRoutes);

module.exports = router;