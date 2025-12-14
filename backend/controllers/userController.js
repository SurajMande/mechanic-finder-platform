const User = require("../models/User")
const Mechanic = require("../models/Mechanic")
const Booking = require("../models/Booking")
const bcrypt = require("bcryptjs")

// Update profile
const updateProfile = async (req, res) => {
  try {
    const updates = req.body
    const userRole = req.user.role

    let user
    if (userRole === "user") {
      user = await User.findById(req.user._id)
    } else {
      user = await Mechanic.findById(req.user._id)
    }

    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    // Update allowed fields
    const allowedUpdates = ["name", "phone", "address", "vehicleInfo", "specialization", "yearsOfExperience"]
    Object.keys(updates).forEach((key) => {
      if (allowedUpdates.includes(key)) {
        user[key] = updates[key]
      }
    })

    await user.save()

    res.json({ message: "Profile updated successfully", user })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Change password
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body
    const userRole = req.user.role

    let user
    if (userRole === "user") {
      user = await User.findById(req.user._id)
    } else {
      user = await Mechanic.findById(req.user._id)
    }

    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    // Check current password
    const isMatch = await user.matchPassword(currentPassword)
    if (!isMatch) {
      return res.status(400).json({ message: "Current password is incorrect" })
    }

    // Update password
    user.password = newPassword
    await user.save()

    res.json({ message: "Password changed successfully" })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Delete account
const deleteAccount = async (req, res) => {
  try {
    const userRole = req.user.role

    if (userRole === "user") {
      await User.findByIdAndDelete(req.user._id)
    } else {
      await Mechanic.findByIdAndDelete(req.user._id)
    }

    res.json({ message: "Account deleted successfully" })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Get booking history
const getBookingHistory = async (req, res) => {
  try {
    const userRole = req.user.role
    let bookings

    if (userRole === "user") {
      bookings = await Booking.find({ userId: req.user._id })
        .populate("mechanicId", "name phone rating")
        .populate("requestId", "issue location status")
        .sort({ createdAt: -1 })
    } else {
      bookings = await Booking.find({ mechanicId: req.user._id })
        .populate("userId", "name phone vehicleInfo")
        .populate("requestId", "issue location status")
        .sort({ createdAt: -1 })
    }

    res.json(bookings)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Update mechanic availability
const updateAvailability = async (req, res) => {
  try {
    const { isAvailable } = req.body

    const mechanic = await Mechanic.findById(req.user._id)

    if (!mechanic) {
      return res.status(404).json({ message: "Mechanic not found" })
    }

    mechanic.isAvailable = isAvailable
    await mechanic.save()

    res.json({ message: "Availability updated", isAvailable: mechanic.isAvailable })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Update mechanic location
const updateLocation = async (req, res) => {
  try {
    const { latitude, longitude } = req.body

    const mechanic = await Mechanic.findById(req.user._id)

    if (!mechanic) {
      return res.status(404).json({ message: "Mechanic not found" })
    }

    mechanic.currentLocation = { latitude, longitude }
    await mechanic.save()

    res.json({ message: "Location updated", currentLocation: mechanic.currentLocation })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

module.exports = {
  updateProfile,
  changePassword,
  deleteAccount,
  getBookingHistory,
  updateAvailability,
  updateLocation,
}
