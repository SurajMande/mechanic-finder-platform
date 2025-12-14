const express = require("express")
const {
  createRequest,
  getBroadcastRequests,
  respondToRequest,
  getRequestStatus,
  getActiveRequest,
  updateRequestStatus,
  getActiveJob,
} = require("../controllers/requestController")
const { protect } = require("../middlewares/authMiddleware")
const { checkRole } = require("../middlewares/roleMiddleware")

const router = express.Router()

router.post("/create", protect, checkRole("user"), createRequest)
router.get("/broadcast", protect, checkRole("mechanic"), getBroadcastRequests)
router.post("/respond", protect, checkRole("mechanic"), respondToRequest)
router.get("/status/:userId", protect, checkRole("user"), getRequestStatus)
router.get("/active", protect, checkRole("user"), getActiveRequest)
router.post("/update-status", protect, checkRole("mechanic"), updateRequestStatus)
router.get("/active-job", protect, checkRole("mechanic"), getActiveJob)

module.exports = router
