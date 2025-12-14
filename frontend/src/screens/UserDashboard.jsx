"use client"

import { useState, useEffect } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { FiTool, FiMapPin, FiClock, FiCheckCircle, FiAlertCircle, FiUser, FiPlus } from "react-icons/fi"
import axios from "axios"
import Navbar from "../components/Navbar"
import BookingHistory from "../components/BookingHistory"
import ProfileForm from "../components/ProfileForm"
import config from "../config"
import { getAuthHeaders, getUser } from "../utils/auth"

const UserDashboard = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const activeTab = searchParams.get("tab") || "dashboard"
  const user = getUser()
  const [activeRequest, setActiveRequest] = useState(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    if (activeTab === "dashboard") {
      fetchActiveRequest()
      // Poll every 5 seconds for updates
      const interval = setInterval(() => {
        fetchActiveRequest(true)
      }, 5000)

      return () => clearInterval(interval)
    }
  }, [activeTab])

  const fetchActiveRequest = async (isPolling = false) => {
    try {
      if (!isPolling) setLoading(true)
      else setRefreshing(true)

      const response = await axios.get(`${config.API_BASE_URL}/request/active`, {
        headers: getAuthHeaders(),
      })

      setActiveRequest(response.data)
    } catch (error) {
      console.error("Error fetching active request:", error)
      setActiveRequest(null)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "text-yellow-500 bg-yellow-500/10 border-yellow-500/20"
      case "accepted":
        return "text-secondary bg-secondary/10 border-secondary/20"
      case "in-progress":
        return "text-accent bg-accent/10 border-accent/20"
      case "completed":
        return "text-green-500 bg-green-500/10 border-green-500/20"
      case "rejected":
      case "cancelled":
        return "text-red-500 bg-red-500/10 border-red-500/20"
      default:
        return "text-muted-foreground bg-muted/10 border-border"
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "pending":
        return <FiClock />
      case "accepted":
      case "in-progress":
        return <FiTool />
      case "completed":
        return <FiCheckCircle />
      case "rejected":
      case "cancelled":
        return <FiAlertCircle />
      default:
        return <FiClock />
    }
  }

  if (loading && activeTab === "dashboard") {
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, {user?.name}!</h1>
          <p className="text-muted-foreground">Manage your service requests and track mechanics</p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-border">
          <button
            onClick={() => navigate("/user-dashboard?tab=dashboard")}
            className={`px-6 py-3 font-medium transition-all relative ${
              activeTab === "dashboard" ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Dashboard
            {activeTab === "dashboard" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"></div>}
          </button>
          <button
            onClick={() => navigate("/user-dashboard?tab=history")}
            className={`px-6 py-3 font-medium transition-all relative ${
              activeTab === "history" ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            History
            {activeTab === "history" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"></div>}
          </button>
          <button
            onClick={() => navigate("/user-dashboard?tab=profile")}
            className={`px-6 py-3 font-medium transition-all relative ${
              activeTab === "profile" ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Profile
            {activeTab === "profile" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"></div>}
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "dashboard" && (
          <>
            {/* Active Request Card */}
            {activeRequest ? (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-foreground">Active Request</h2>
                  {refreshing && <div className="text-sm text-muted-foreground">Updating...</div>}
                </div>

                <div className="bg-card border border-border rounded-xl p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <FiTool className="text-primary text-xl" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-1">{activeRequest.issue}</h3>
                        <p className="text-sm text-muted-foreground flex items-center gap-2">
                          <FiMapPin className="flex-shrink-0" />
                          {activeRequest.location?.address}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`px-3 py-1 rounded-full text-sm font-medium border flex items-center gap-2 ${getStatusColor(activeRequest.status)}`}
                    >
                      {getStatusIcon(activeRequest.status)}
                      {activeRequest.status.charAt(0).toUpperCase() + activeRequest.status.slice(1)}
                    </div>
                  </div>

                  {activeRequest.mechanicId && (
                    <div className="bg-background rounded-lg p-4 mb-4">
                      <h4 className="text-sm font-semibold text-foreground mb-3">Mechanic Details</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Name</span>
                          <span className="text-sm font-medium text-foreground">{activeRequest.mechanicId.name}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Phone</span>
                          <span className="text-sm font-medium text-foreground">{activeRequest.mechanicId.phone}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Rating</span>
                          <span className="text-sm font-medium text-foreground">
                            {activeRequest.mechanicId.rating} / 5.0
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3">
                    {activeRequest.status === "accepted" || activeRequest.status === "in-progress" ? (
                      <button
                        onClick={() => navigate("/track")}
                        className="px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium transition-colors"
                      >
                        Track Mechanic
                      </button>
                    ) : null}

                    {activeRequest.status === "pending" && (
                      <div className="text-sm text-muted-foreground flex items-center gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                        Waiting for mechanic to accept...
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="mb-8">
                <div className="bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/10 border border-primary/30 rounded-xl p-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <FiTool className="text-primary text-2xl" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">No Active Requests</h3>
                  <p className="text-muted-foreground mb-6">
                    Need help with your vehicle? Create a new service request
                  </p>
                  <button
                    onClick={() => navigate("/request")}
                    className="px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-colors inline-flex items-center gap-2"
                  >
                    <FiPlus />
                    Create Request
                  </button>
                </div>
              </div>
            )}

            {/* Quick Actions */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <button
                  onClick={() => navigate("/request")}
                  className="bg-card border border-border hover:border-primary rounded-xl p-6 transition-all group text-left"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <FiPlus className="text-primary text-xl" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">New Request</h3>
                  <p className="text-sm text-muted-foreground">Create a new service request</p>
                </button>

                <button
                  onClick={() => navigate("/user-dashboard?tab=history")}
                  className="bg-card border border-border hover:border-primary rounded-xl p-6 transition-all group text-left"
                >
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                    <FiClock className="text-secondary text-xl" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">History</h3>
                  <p className="text-sm text-muted-foreground">View past service requests</p>
                </button>

                <button
                  onClick={() => navigate("/user-dashboard?tab=profile")}
                  className="bg-card border border-border hover:border-primary rounded-xl p-6 transition-all group text-left"
                >
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                    <FiUser className="text-accent text-xl" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Profile</h3>
                  <p className="text-sm text-muted-foreground">Update your information</p>
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-card border border-border rounded-xl p-6">
                <div className="text-2xl font-bold text-foreground mb-1">0</div>
                <div className="text-sm text-muted-foreground">Total Requests</div>
              </div>
              <div className="bg-card border border-border rounded-xl p-6">
                <div className="text-2xl font-bold text-foreground mb-1">0</div>
                <div className="text-sm text-muted-foreground">Completed</div>
              </div>
              <div className="bg-card border border-border rounded-xl p-6">
                <div className="text-2xl font-bold text-foreground mb-1">-</div>
                <div className="text-sm text-muted-foreground">Avg Response</div>
              </div>
              <div className="bg-card border border-border rounded-xl p-6">
                <div className="text-2xl font-bold text-foreground mb-1">$0</div>
                <div className="text-sm text-muted-foreground">Total Spent</div>
              </div>
            </div>
          </>
        )}

        {activeTab === "history" && <BookingHistory />}
        {activeTab === "profile" && <ProfileForm />}
      </div>
    </div>
  )
}

export default UserDashboard
