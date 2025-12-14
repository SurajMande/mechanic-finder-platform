const jwt = require("jsonwebtoken")
const User = require("../models/User")
const Mechanic = require("../models/Mechanic")

// Generate JWT Token
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  })
}

// Register User
const registerUser = async (req, res) => {
  try {
    const { name, email, password, phone, role, specialization, experience } = req.body

    // Validate role
    if (role && role !== "user" && role !== "mechanic") {
      return res.status(400).json({ message: "Invalid role specified" })
    }

    const userRole = role || "user"

    // Check if user exists
    let existingUser
    if (userRole === "user") {
      existingUser = await User.findOne({ email })
    } else {
      existingUser = await Mechanic.findOne({ email })
    }

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" })
    }

    // Validate mechanic-specific fields
    if (userRole === "mechanic") {
      if (!specialization) {
        return res.status(400).json({ message: "Specialization is required for mechanics" })
      }
      if (experience === undefined || experience === null) {
        return res.status(400).json({ message: "Experience is required for mechanics" })
      }
      if (experience < 0 || experience > 50) {
        return res.status(400).json({ message: "Experience must be between 0 and 50 years" })
      }
    }

    // Create user
    let newUser
    if (userRole === "user") {
      newUser = await User.create({
        name,
        email,
        password,
        phone,
        role: "user",
      })
    } else {
      newUser = await Mechanic.create({
        name,
        email,
        password,
        phone,
        specialization,
        experience: Number(experience),
        role: "mechanic",
      })
    }

    if (newUser) {
      res.status(201).json({
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        role: newUser.role,
        ...(userRole === "mechanic" && {
          specialization: newUser.specialization,
          experience: newUser.experience,
        }),
        token: generateToken(newUser._id, newUser.role),
      })
    } else {
      res.status(400).json({ message: "Invalid user data" })
    }
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Login User
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body

    // Check user in both collections
    let user = await User.findOne({ email })
    let role = "user"

    if (!user) {
      user = await Mechanic.findOne({ email })
      role = "mechanic"
    }

    if (user) {
      let passwordMatch = false
      if (role === "user" && user.matchPassword) {
        passwordMatch = await user.matchPassword(password)
      } else if (role === "mechanic" && user.comparePassword) {
        passwordMatch = await user.comparePassword(password)
      }

      if (passwordMatch) {
        res.json({
          _id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
          ...(role === "mechanic" && {
            specialization: user.specialization,
            experience: user.experience,
            isAvailable: user.isAvailable,
          }),
          token: generateToken(user._id, user.role),
        })
      } else {
        res.status(401).json({ message: "Invalid email or password" })
      }
    } else {
      res.status(401).json({ message: "Invalid email or password" })
    }
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Get current user profile
const getProfile = async (req, res) => {
  try {
    res.json(req.user)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

module.exports = {
  registerUser,
  loginUser,
  getProfile,
}
