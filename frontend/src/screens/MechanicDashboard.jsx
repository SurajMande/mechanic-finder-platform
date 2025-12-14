"use client"

import { useState, useEffect } from "react"
import { FiTool, FiCheckCircle, FiClock, FiMapPin, FiPhone, FiUser, FiToggleLeft, FiToggleRight } from "react-icons/fi"
import axios from "axios"
import Navbar from "../components/Navbar"
import LiveJobCard from "../components/LiveJobCard"
import config from "../config"
import { getAuthHeaders, getUser } from "../utils/auth"

const MechanicDashboard = () => {
  const user = getUser()
  const [incomingRequests, setIncomingRequests] = useState([])
  const [activeJob, setActiveJob] = useState(null)
  const [isAvailable, setIsAvailable] = useState(true)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [respondingTo, setRespondingTo] = useState(null)

  useEffect(() => {
    fetchDashboardData()
    // Poll every 3 seconds for new requests
    const interval = setInterval(() => {
      fetchDashboardData(true)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const fetchDashboardData = async (isPolling = false) => {
    try {
      if (!isPolling) setLoading(true)
      else setRefreshing(true)

      // Fetch incoming requests and active job in parallel
      const [requestsResponse, activeJobResponse] = await Promise.all([
        axios.get(`${config.API_BASE_URL}/request/broadcast`, {
          headers: getAuthHeaders(),
        }),
        axios.get(`${config.API_BASE_URL}/request/active-job`, {
          headers: getAuthHeaders(),
        }),
      ])

      setIncomingRequests(requestsResponse.data)
      setActiveJob(activeJobResponse.data)
    } catch (error) {
      console.error("Error fetching dashboard data:", error)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  const handleToggleAvailability = async () => {
    try {
      const response = await axios.put(
        `${config.API_BASE_URL}/user/availability`,
        { isAvailable: !isAvailable },
        { headers: getAuthHeaders() },
      )
      setIsAvailable(response.data.isAvailable)
    } catch (error) {
      console.error("Error updating availability:", error)
    }
  }

  const handleRespondToRequest = async (requestId, action) => {
    setRespondingTo(requestId)
    try {
      await axios.post(`${config.API_BASE_URL}/request/respond`, { requestId, action }, { headers: getAuthHeaders() })

      // Refresh dashboard data
      await fetchDashboardData()
    } catch (error) {
      console.error("Error responding to request:", error)
      alert(error.response?.data?.message || "Failed to respond to request")
    } finally {
      setRespondingTo(null)
    }
  }

  const handleUpdateJobStatus = async (status) => {
    try {
      await axios.post(
        `${config.API_BASE_URL}/request/update-status`,
        { requestId: activeJob._id, status },
        { headers: getAuthHeaders() },
      )

      // Update location periodically
      if (navigator.geolocation && status === "in-progress") {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            await axios.put(
              `${config.API_BASE_URL}/user/location`,
              {
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
              },
              { headers: getAuthHeaders() },
            )
          },
          (error) => console.error("Error getting location:", error),
        )
      }

      await fetchDashboardData()
    } catch (error) {
      console.error("Error updating job status:", error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading dashboard...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Mechanic Dashboard</h1>
            <p className="text-muted-foreground">Manage incoming requests and active jobs</p>
          </div>

          <button
            onClick={handleToggleAvailability}
            className={`flex items-center gap-3 px-6 py-3 rounded-lg font-semibold transition-all ${
              isAvailable
                ? "bg-accent hover:bg-accent/90 text-accent-foreground"
                : "bg-muted hover:bg-muted/80 text-foreground"
            }`}
          >
            {isAvailable ? <FiToggleRight size={24} /> : <FiToggleLeft size={24} />}
            <span>{isAvailable ? "Available" : "Offline"}</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="text-2xl font-bold text-foreground mb-1">{user?.completedJobs || 0}</div>
            <div className="text-sm text-muted-foreground">Completed Jobs</div>
          </div>
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="text-2xl font-bold text-foreground mb-1">{user?.rating || 5.0}</div>
            <div className="text-sm text-muted-foreground">Rating</div>
          </div>
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="text-2xl font-bold text-foreground mb-1">{activeJob ? "1" : "0"}</div>
            <div className="text-sm text-muted-foreground">Active Jobs</div>
          </div>
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="text-2xl font-bold text-foreground mb-1">{incomingRequests.length}</div>
            <div className="text-sm text-muted-foreground">Pending Requests</div>
          </div>
        </div>

        {/* Active Job */}
        {activeJob && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-foreground">Active Job</h2>
              {refreshing && <div className="text-sm text-muted-foreground">Updating...</div>}
            </div>

            <LiveJobCard job={activeJob} onUpdateStatus={handleUpdateJobStatus} />
          </div>
        )}

        {/* Incoming Requests */}
        {!activeJob && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-foreground">
                Incoming Requests {incomingRequests.length > 0 && `(${incomingRequests.length})`}
              </h2>
              {refreshing && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                  Live
                </div>
              )}
            </div>

            {incomingRequests.length === 0 ? (
              <div className="bg-card border border-border rounded-xl p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <FiClock className="text-muted-foreground text-2xl" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">No Pending Requests</h3>
                <p className="text-muted-foreground">
                  {isAvailable
                    ? "Waiting for new service requests to come in..."
                    : "You're offline. Toggle availability to receive requests."}
                </p>
              </div>
            ) : (
              <div className="grid gap-4">
                {incomingRequests.map((request) => (
                  <div key={request._id} className="bg-card border border-border rounded-xl p-6">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                      {/* Request Info */}
                      <div className="flex-1">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <FiTool className="text-primary text-xl" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-foreground mb-2">{request.issue}</h3>
                            <div className="space-y-2">
                              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                                <FiMapPin className="flex-shrink-0 mt-0.5" />
                                <span>{request.location?.address}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <FiClock className="flex-shrink-0" />
                                <span>{new Date(request.createdAt).toLocaleString()}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Customer Info */}
                        <div className="bg-background rounded-lg p-4">
                          <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                            <FiUser className="text-primary" />
                            Customer Details
                          </h4>
                          <div className="grid sm:grid-cols-2 gap-3">
                            <div>
                              <div className="text-xs text-muted-foreground mb-1">Name</div>
                              <div className="text-sm font-medium text-foreground">{request.userId?.name}</div>
                            </div>
                            <div>
                              <div className="text-xs text-muted-foreground mb-1">Phone</div>
                              <a
                                href={`tel:${request.userId?.phone}`}
                                className="text-sm font-medium text-primary hover:underline flex items-center gap-1"
                              >
                                <FiPhone size={12} />
                                {request.userId?.phone}
                              </a>
                            </div>
                            {request.userId?.vehicleInfo && (
                              <>
                                <div>
                                  <div className="text-xs text-muted-foreground mb-1">Vehicle</div>
                                  <div className="text-sm font-medium text-foreground">
                                    {request.userId.vehicleInfo.make} {request.userId.vehicleInfo.model}
                                  </div>
                                </div>
                                <div>
                                  <div className="text-xs text-muted-foreground mb-1">Year</div>
                                  <div className="text-sm font-medium text-foreground">
                                    {request.userId.vehicleInfo.year}
                                  </div>
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex lg:flex-col gap-3 lg:min-w-[140px]">
                        <button
                          onClick={() => handleRespondToRequest(request._id, "accept")}
                          disabled={respondingTo === request._id}
                          className="flex-1 lg:flex-none px-6 py-3 bg-accent hover:bg-accent/90 disabled:bg-accent/50 text-accent-foreground rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                        >
                          <FiCheckCircle />
                          {respondingTo === request._id ? "..." : "Accept"}
                        </button>
                        <button
                          onClick={() => handleRespondToRequest(request._id, "reject")}
                          disabled={respondingTo === request._id}
                          className="flex-1 lg:flex-none px-6 py-3 bg-muted hover:bg-muted/80 disabled:bg-muted/50 text-foreground rounded-lg font-semibold transition-colors"
                        >
                          Decline
                        </button>
                      </div>
                    </div>

                    {/* Urgency Badge */}
                    <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                      <span
                        className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                          request.urgency === "high"
                            ? "bg-red-500/10 text-red-500"
                            : request.urgency === "medium"
                              ? "bg-yellow-500/10 text-yellow-500"
                              : "bg-accent/10 text-accent"
                        }`}
                      >
                        {request.urgency?.charAt(0).toUpperCase() + request.urgency?.slice(1)} Priority
                      </span>
                      <span className="text-xs text-muted-foreground">First to accept gets the job</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default MechanicDashboard
