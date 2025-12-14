const Request = require("../models/Request")
const Booking = require("../models/Booking")
const Mechanic = require("../models/Mechanic")

// Create a new request (User only)
const createRequest = async (req, res) => {
  try {
    const { issue, location, urgency } = req.body

    console.log("[v0] Create request data:", { issue, location, urgency, userId: req.user._id })

    // Validate issue
    if (!issue || !issue.trim()) {
      return res.status(400).json({ message: "Issue description is required" })
    }

    // Validate location object
    if (
      !location ||
      !location.address ||
      !location.coordinates ||
      location.coordinates.type !== "Point" ||
      !Array.isArray(location.coordinates.coordinates) ||
      location.coordinates.coordinates.length !== 2
    ) {
      return res.status(400).json({ message: "Valid location information is required" })
    }

    const [lon, lat] = location.coordinates.coordinates

    // Validate coordinate values
    if (typeof lat !== "number" || typeof lon !== "number") {
      return res.status(400).json({ message: "Coordinates must be numbers" })
    }

    if (lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      return res.status(400).json({ message: "Coordinates out of valid range" })
    }

    const request = await Request.create({
      userId: req.user._id,
      issue: issue.trim(),
      location: {
        address: location.address.trim(),
        coordinates: {
          type: "Point",
          coordinates: [lon, lat], // longitude first (MongoDB rule)
        },
      },
      urgency: urgency || "medium",
      status: "pending",
    })

    console.log("[v0] Request created successfully:", request._id)

    const populatedRequest = await Request.findById(request._id).populate(
      "userId",
      "name phone email"
    )

    res.status(201).json(populatedRequest)
  } catch (error) {
    console.error("[v0] Create request error:", error)
    res.status(500).json({ message: "Server error", error: error.message })
  }
}


// Get broadcast requests (Mechanic only - pending requests)
const getBroadcastRequests = async (req, res) => {
  try {
    const requests = await Request.find({ status: "pending" })
      .populate("userId", "name phone email vehicleInfo")
      .sort({ createdAt: -1 })
      .limit(20)

    res.json(requests)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Respond to request (Mechanic only)
const respondToRequest = async (req, res) => {
  try {
    const { requestId, action } = req.body

    const request = await Request.findById(requestId)

    if (!request) {
      return res.status(404).json({ message: "Request not found" })
    }

    if (request.status !== "pending") {
      return res.status(400).json({ message: "Request is no longer available" })
    }

    if (action === "accept") {
      request.status = "accepted"
      request.mechanicId = req.user._id
      request.responseTime = new Date()

      await request.save()

      // Create booking
      const booking = await Booking.create({
        requestId: request._id,
        userId: request.userId,
        mechanicId: req.user._id,
        status: "scheduled",
      })

      res.json({ message: "Request accepted successfully", request, booking })
    } else if (action === "reject") {
      // Don't update request, just ignore it for this mechanic
      res.json({ message: "Request declined" })
    } else {
      res.status(400).json({ message: "Invalid action" })
    }
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Get request status (User only)
const getRequestStatus = async (req, res) => {
  try {
    const { userId } = req.params

    if (userId !== req.user._id.toString()) {
      return res.status(403).json({ message: "Access denied" })
    }

    const requests = await Request.find({ userId })
      .populate("mechanicId", "name phone rating currentLocation")
      .sort({ createdAt: -1 })
      .limit(10)

    res.json(requests)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Get active request (User only)
const getActiveRequest = async (req, res) => {
  try {
    const activeRequest = await Request.findOne({
      userId: req.user._id,
      status: { $in: ["pending", "accepted", "in-progress"] },
    })
      .populate("mechanicId", "name phone rating currentLocation")
      .sort({ createdAt: -1 })

    res.json(activeRequest)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Update request status (Mechanic only)
const updateRequestStatus = async (req, res) => {
  try {
    const { requestId, status } = req.body

    const request = await Request.findById(requestId)

    if (!request) {
      return res.status(404).json({ message: "Request not found" })
    }

    if (request.mechanicId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Access denied" })
    }

    request.status = status
    await request.save()

    // Update booking if status is completed
    if (status === "completed") {
      const booking = await Booking.findOne({ requestId: request._id })
      if (booking) {
        booking.status = "completed"
        booking.endTime = new Date()
        await booking.save()
      }

      // Update mechanic completed jobs
      await Mechanic.findByIdAndUpdate(req.user._id, {
        $inc: { completedJobs: 1 },
      })
    }

    res.json({ message: "Request status updated", request })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Get mechanic's active job
const getActiveJob = async (req, res) => {
  try {
    const activeRequest = await Request.findOne({
      mechanicId: req.user._id,
      status: { $in: ["accepted", "in-progress"] },
    })
      .populate("userId", "name phone email vehicleInfo")
      .sort({ createdAt: -1 })

    res.json(activeRequest)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

module.exports = {
  createRequest,
  getBroadcastRequests,
  respondToRequest,
  getRequestStatus,
  getActiveRequest,
  updateRequestStatus,
  getActiveJob,
}
