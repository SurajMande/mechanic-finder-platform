"use client"

import { useState, useEffect } from "react"
import { FiTool, FiMapPin, FiClock, FiDollarSign, FiStar, FiUser } from "react-icons/fi"
import axios from "axios"
import config from "../config"
import { getAuthHeaders, getUser } from "../utils/auth"

const BookingHistory = () => {
  const user = getUser()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    fetchBookingHistory()
  }, [])

  const fetchBookingHistory = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${config.API_BASE_URL}/user/bookings/history`, {
        headers: getAuthHeaders(),
      })
      setBookings(response.data)
    } catch (error) {
      console.error("Error fetching booking history:", error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "text-green-500 bg-green-500/10"
      case "in-progress":
        return "text-accent bg-accent/10"
      case "scheduled":
        return "text-secondary bg-secondary/10"
      case "cancelled":
        return "text-red-500 bg-red-500/10"
      default:
        return "text-muted-foreground bg-muted/10"
    }
  }

  const filteredBookings = bookings.filter((booking) => {
    if (filter === "all") return true
    return booking.status === filter
  })

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading history...</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {["all", "completed", "in-progress", "scheduled", "cancelled"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === status
                ? "bg-primary text-primary-foreground"
                : "bg-card border border-border text-foreground hover:border-primary"
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
            {status === "all" && ` (${bookings.length})`}
          </button>
        ))}
      </div>

      {/* Bookings List */}
      {filteredBookings.length === 0 ? (
        <div className="bg-card border border-border rounded-xl p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
            <FiClock className="text-muted-foreground text-2xl" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">No Bookings Found</h3>
          <p className="text-muted-foreground">
            {filter === "all" ? "You don't have any bookings yet" : `No ${filter} bookings`}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredBookings.map((booking) => (
            <div key={booking._id} className="bg-card border border-border rounded-xl p-6">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                {/* Booking Info */}
                <div className="flex-1">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <FiTool className="text-primary text-xl" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h3 className="text-lg font-semibold text-foreground">{booking.requestId?.issue}</h3>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}
                        >
                          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                        </span>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-2 text-muted-foreground">
                          <FiMapPin className="flex-shrink-0 mt-0.5" />
                          <span>{booking.requestId?.location?.address}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <FiClock className="flex-shrink-0" />
                          <span>{new Date(booking.startTime).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Partner Info */}
                  <div className="bg-background rounded-lg p-4">
                    <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                      <FiUser className="text-primary" />
                      {user?.role === "user" ? "Mechanic" : "Customer"} Details
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Name</div>
                        <div className="text-sm font-medium text-foreground">
                          {user?.role === "user" ? booking.mechanicId?.name : booking.userId?.name}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Phone</div>
                        <div className="text-sm font-medium text-foreground">
                          {user?.role === "user" ? booking.mechanicId?.phone : booking.userId?.phone}
                        </div>
                      </div>
                      {user?.role === "user" && booking.mechanicId?.rating && (
                        <div>
                          <div className="text-xs text-muted-foreground mb-1">Rating</div>
                          <div className="text-sm font-medium text-foreground flex items-center gap-1">
                            <FiStar className="text-primary fill-current" size={12} />
                            {booking.mechanicId.rating} / 5.0
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Booking Stats */}
                <div className="lg:min-w-[200px] space-y-3">
                  {booking.finalCost > 0 && (
                    <div className="bg-background rounded-lg p-4">
                      <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                        <FiDollarSign size={12} />
                        Total Cost
                      </div>
                      <div className="text-2xl font-bold text-foreground">${booking.finalCost}</div>
                    </div>
                  )}

                  {booking.status === "completed" && booking.endTime && (
                    <div className="bg-background rounded-lg p-4">
                      <div className="text-xs text-muted-foreground mb-1">Duration</div>
                      <div className="text-sm font-medium text-foreground">
                        {Math.round((new Date(booking.endTime) - new Date(booking.startTime)) / 60000)} minutes
                      </div>
                    </div>
                  )}

                  {booking.rating && (
                    <div className="bg-background rounded-lg p-4">
                      <div className="text-xs text-muted-foreground mb-1">Your Rating</div>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <FiStar
                            key={i}
                            className={`${i < booking.rating ? "text-primary fill-current" : "text-muted-foreground"}`}
                            size={16}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default BookingHistory
