"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { FiMapPin, FiPhone, FiStar, FiArrowLeft, FiTool } from "react-icons/fi"
import axios from "axios"
import Navbar from "../components/Navbar"
import config from "../config"
import { getAuthHeaders } from "../utils/auth"

const TrackMechanic = () => {
  const navigate = useNavigate()
  const [activeRequest, setActiveRequest] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchActiveRequest()
    // Poll every 5 seconds for location updates
    const interval = setInterval(() => {
      fetchActiveRequest()
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const fetchActiveRequest = async () => {
    try {
      const response = await axios.get(`${config.API_BASE_URL}/request/active`, {
        headers: getAuthHeaders(),
      })

      if (!response.data || !response.data.mechanicId) {
        navigate("/user-dashboard")
        return
      }

      setActiveRequest(response.data)
      setLoading(false)
    } catch (error) {
      console.error("Error fetching request:", error)
      navigate("/user-dashboard")
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading tracking information...</p>
          </div>
        </div>
      </div>
    )
  }

  const mechanic = activeRequest?.mechanicId
  const location = mechanic?.currentLocation || { latitude: 37.7749, longitude: -122.4194 }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <div className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <button
          onClick={() => navigate("/user-dashboard")}
          className="mb-6 flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <FiArrowLeft />
          Back to Dashboard
        </button>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Map Section */}
          <div className="bg-card border border-border rounded-xl p-6 lg:row-span-2">
            <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <FiMapPin className="text-primary" />
              Live Location
            </h2>

            {/* Mock Map */}
            <div className="relative bg-muted rounded-lg h-96 mb-4 overflow-hidden">
              <img
                src={`https://api.mapbox.com/styles/v1/mapbox/dark-v11/static/pin-s-l+ff6b35(${location.longitude},${location.latitude})/${location.longitude},${location.latitude},13,0/600x400@2x?access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycXBndHRqcmZ3N3gifQ.rJcFIG214AriISLbB6B5aw`}
                alt="Mechanic Location"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm px-3 py-2 rounded-lg border border-border">
                <div className="text-xs text-muted-foreground mb-1">Mechanic Location</div>
                <div className="text-sm font-medium text-foreground">
                  {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
                </div>
              </div>
              <div className="absolute bottom-4 right-4">
                <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
              </div>
            </div>

            <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
              <div className="text-sm font-medium text-foreground mb-1">
                {activeRequest?.status === "accepted" ? "On the way" : "Working on your vehicle"}
              </div>
              <div className="text-xs text-muted-foreground">Location updates every 5 seconds</div>
            </div>
          </div>

          {/* Mechanic Info */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="text-xl font-semibold text-foreground mb-4">Mechanic Details</h2>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                <FiTool className="text-primary text-2xl" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">{mechanic?.name}</h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <FiStar className="text-primary fill-current" />
                  <span>
                    {mechanic?.rating} / 5.0 ({mechanic?.completedJobs || 0} jobs)
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Phone Number</div>
                <a
                  href={`tel:${mechanic?.phone}`}
                  className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
                >
                  <FiPhone />
                  <span className="font-medium">{mechanic?.phone}</span>
                </a>
              </div>

              <div>
                <div className="text-sm text-muted-foreground mb-1">Status</div>
                <div className="flex items-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full ${mechanic?.isAvailable ? "bg-accent" : "bg-red-500"} animate-pulse`}
                  ></div>
                  <span className="font-medium text-foreground">{mechanic?.isAvailable ? "Available" : "Busy"}</span>
                </div>
              </div>

              {mechanic?.specialization && mechanic.specialization.length > 0 && (
                <div>
                  <div className="text-sm text-muted-foreground mb-2">Specializations</div>
                  <div className="flex flex-wrap gap-2">
                    {mechanic.specialization.map((spec, index) => (
                      <span key={index} className="px-3 py-1 bg-muted rounded-full text-xs font-medium text-foreground">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Request Info */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="text-xl font-semibold text-foreground mb-4">Request Details</h2>

            <div className="space-y-4">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Issue</div>
                <div className="text-foreground font-medium">{activeRequest?.issue}</div>
              </div>

              <div>
                <div className="text-sm text-muted-foreground mb-1">Location</div>
                <div className="text-foreground flex items-start gap-2">
                  <FiMapPin className="flex-shrink-0 mt-1" />
                  <span>{activeRequest?.location?.address}</span>
                </div>
              </div>

              <div>
                <div className="text-sm text-muted-foreground mb-1">Urgency</div>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                    activeRequest?.urgency === "high"
                      ? "bg-red-500/10 text-red-500"
                      : activeRequest?.urgency === "medium"
                        ? "bg-yellow-500/10 text-yellow-500"
                        : "bg-accent/10 text-accent"
                  }`}
                >
                  {activeRequest?.urgency?.charAt(0).toUpperCase() + activeRequest?.urgency?.slice(1)}
                </span>
              </div>

              <div>
                <div className="text-sm text-muted-foreground mb-1">Request Time</div>
                <div className="text-foreground">{new Date(activeRequest?.createdAt).toLocaleString()}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TrackMechanic
