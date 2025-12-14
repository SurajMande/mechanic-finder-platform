const express = require("express")
const {
  updateProfile,
  changePassword,
  deleteAccount,
  getBookingHistory,
  updateAvailability,
  updateLocation,
} = require("../controllers/userController")
const { protect } = require("../middlewares/authMiddleware")
const { checkRole } = require("../middlewares/roleMiddleware")

const router = express.Router()

router.put("/profile", protect, updateProfile)
router.put("/change-password", protect, changePassword)
router.delete("/account", protect, deleteAccount)
router.get("/bookings/history", protect, getBookingHistory)
router.put("/availability", protect, checkRole("mechanic"), updateAvailability)
router.put("/location", protect, checkRole("mechanic"), updateLocation)

module.exports = router
