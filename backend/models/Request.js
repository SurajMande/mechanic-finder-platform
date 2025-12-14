const mongoose = require("mongoose")

const requestSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    mechanicId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Mechanic",
      default: null,
    },
    issue: {
      type: String,
      required: true,
    },
    location: {
      address: {
        type: String,
        required: true,
      },
      coordinates: {
        type: {
          type: String,
          enum: ["Point"],
          required: true,
        },
        coordinates: {
          type: [Number], // [longitude, latitude]
          required: true,
        },
      },
    },
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected", "in-progress", "completed", "cancelled"],
      default: "pending",
    },
    urgency: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },
    estimatedCost: {
      type: Number,
      default: 0,
    },
    responseTime: Date,
  },
  { timestamps: true }
)

/* ✅ CORRECT GEO INDEX */
requestSchema.index({ "location.coordinates": "2dsphere" })

requestSchema.index({ status: 1 })
requestSchema.index({ userId: 1 })
requestSchema.index({ mechanicId: 1 })
module.exports = mongoose.model("Request", requestSchema)
