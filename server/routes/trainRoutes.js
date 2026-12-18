const express = require("express");
const router = express.Router();

const {
  addTrain,
  getAllTrains,
  getTrainById,
  searchTrains
} = require("../controllers/trainController");

const authMiddleware = require("../middleware/authMiddleware");

// Check whether the logged-in user is an administrator
const adminMiddleware = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Access denied. Admin permission required."
    });
  }

  next();
};

// Public routes
router.get("/all", getAllTrains);
router.get("/search", searchTrains);
router.get("/:id", getTrainById);

// Admin-only route
router.post("/add", authMiddleware, adminMiddleware, addTrain);

module.exports = router;