"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Wrench, MapPin, CheckCircle, Navigation, Loader2 } from "lucide-react"
import axios from "axios"
import toast from "react-hot-toast"
import Navbar from "../components/Navbar"
import config from "../config"
import { getAuthHeaders } from "../utils/auth"

const RequestPage = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    issue: "",
    address: "",
    latitude: "",
    longitude: "",
    urgency: "medium",
  })
  const [loading, setLoading] = useState(false)
  const [locationLoading, setLocationLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser")
      return
    }

    setLocationLoading(true)

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude
        const lon = position.coords.longitude

        console.log("[v0] Location obtained:", { lat, lon })

        // Update coordinates immediately
        setFormData((prev) => ({
          ...prev,
          latitude: lat.toString(),
          longitude: lon.toString(),
        }))

        // Fetch address from reverse geocoding
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1`,
          )
          const data = await response.json()

          console.log("[v0] Geocoding response:", data)

          if (data.display_name) {
            setFormData((prev) => ({
              ...prev,
              address: data.display_name,
              latitude: lat.toString(),
              longitude: lon.toString(),
            }))
            toast.success("Location detected successfully!")
          } else {
            setFormData((prev) => ({
              ...prev,
              address: `Lat: ${lat.toFixed(6)}, Lon: ${lon.toFixed(6)}`,
              latitude: lat.toString(),
              longitude: lon.toString(),
            }))
            toast.success("Location coordinates obtained!")
          }
        } catch (geocodeError) {
          console.error("[v0] Geocoding error:", geocodeError)
          setFormData((prev) => ({
            ...prev,
            address: `Lat: ${lat.toFixed(6)}, Lon: ${lon.toFixed(6)}`,
            latitude: lat.toString(),
            longitude: lon.toString(),
          }))
          toast.success("Location coordinates obtained!")
        }

        setLocationLoading(false)
      },
      (error) => {
        console.error("[v0] Geolocation error:", error)
        let errorMessage = "Could not get your location. "

        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage += "Please allow location access in your browser."
            break
          case error.POSITION_UNAVAILABLE:
            errorMessage += "Location information is unavailable."
            break
          case error.TIMEOUT:
            errorMessage += "Location request timed out."
            break
          default:
            errorMessage += "Please enter your location manually."
        }

        toast.error(errorMessage)
        setLocationLoading(false)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      },
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    console.log("[v0] Submitting form with data:", formData)

    // Validate all fields
    if (!formData.issue.trim()) {
      toast.error("Please describe the issue with your vehicle")
      setLoading(false)
      return
    }

    if (!formData.address.trim()) {
      toast.error("Please enter your location address")
      setLoading(false)
      return
    }

    if (!formData.latitude || !formData.longitude) {
      toast.error("Please provide location coordinates by clicking 'Use my current location' or entering manually")
      setLoading(false)
      return
    }

    // Validate coordinate values
    const lat = Number.parseFloat(formData.latitude)
    const lon = Number.parseFloat(formData.longitude)

    if (isNaN(lat) || isNaN(lon)) {
      toast.error("Invalid coordinates. Please check your latitude and longitude values.")
      setLoading(false)
      return
    }

    if (lat < -90 || lat > 90) {
      toast.error("Latitude must be between -90 and 90")
      setLoading(false)
      return
    }

    if (lon < -180 || lon > 180) {
      toast.error("Longitude must be between -180 and 180")
      setLoading(false)
      return
    }

    try {
      const requestData = {
  issue: formData.issue.trim(),
  location: {
    address: formData.address.trim(),
    coordinates: {
      type: "Point",
      coordinates: [lon, lat], // IMPORTANT: [longitude, latitude]
    },
  },
  urgency: formData.urgency,
}


      console.log("[v0] Sending request to backend:", requestData)

      const response = await axios.post(`${config.API_BASE_URL}/request/create`, requestData, {
        headers: getAuthHeaders(),
      })

      console.log("[v0] Request created successfully:", response.data)

      toast.success("Request submitted successfully! Mechanics will be notified.")
      setSuccess(true)

      setTimeout(() => {
        navigate("/user-dashboard")
      }, 2000)
    } catch (err) {
      console.error("[v0] Request creation error:", err)
      const errorMessage = err.response?.data?.message || "Failed to create request. Please try again."
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const isFormValid = () => {
    return (
      formData.issue.trim() !== "" &&
      formData.address.trim() !== "" &&
      formData.latitude &&
      formData.longitude &&
      !loading
    )
  }

  if (success) {
    return (
      <div className="min-h-screen flex flex-col bg-muted/30">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="text-center max-w-md">
            <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6 shadow-lg">
              <CheckCircle className="text-accent" size={40} />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-3">Request Submitted!</h2>
            <p className="text-muted-foreground mb-6">
              Your request has been broadcast to nearby mechanics. You'll be notified when a mechanic accepts.
            </p>
            <Loader2 className="w-8 h-8 animate-spin mx-auto text-primary" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-muted/30 via-background to-muted/30">
      <Navbar />

      <div className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Create Service Request</h1>
          <p className="text-muted-foreground">Tell us about your vehicle issue and location</p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="issue" className="block text-sm font-semibold text-foreground mb-2">
                Issue Description <span className="text-red-500">*</span>
              </label>
              <textarea
                id="issue"
                name="issue"
                value={formData.issue}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-3 bg-muted/50 border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none transition-all"
                placeholder="Describe your vehicle problem in detail (e.g., engine won't start, flat tire, etc.)"
              />
            </div>

            <div>
              <label htmlFor="address" className="block text-sm font-semibold text-foreground mb-2">
                Location <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-3 bg-muted/50 border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  placeholder="Enter your full address"
                />
              </div>
              <button
                type="button"
                onClick={handleGetLocation}
                disabled={locationLoading}
                className="mt-3 flex items-center gap-2 text-sm text-primary hover:text-primary/80 font-medium transition-colors disabled:opacity-50"
              >
                {locationLoading ? <Loader2 size={16} className="animate-spin" /> : <Navigation size={16} />}
                {locationLoading ? "Getting location..." : "Use my current location"}
              </button>
              {formData.latitude && formData.longitude && (
                <p className="mt-2 text-xs text-accent flex items-center gap-1">
                  <CheckCircle size={14} />
                  Location set: {Number.parseFloat(formData.latitude).toFixed(6)},{" "}
                  {Number.parseFloat(formData.longitude).toFixed(6)}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="latitude" className="block text-sm font-medium text-foreground mb-2">
                  Latitude <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  id="latitude"
                  name="latitude"
                  value={formData.latitude}
                  onChange={handleChange}
                  step="any"
                  required
                  className="w-full px-4 py-3 bg-muted/50 border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  placeholder="e.g., 19.0760"
                />
              </div>
              <div>
                <label htmlFor="longitude" className="block text-sm font-medium text-foreground mb-2">
                  Longitude <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  id="longitude"
                  name="longitude"
                  value={formData.longitude}
                  onChange={handleChange}
                  step="any"
                  required
                  className="w-full px-4 py-3 bg-muted/50 border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  placeholder="e.g., 72.8777"
                />
              </div>
            </div>

            <div>
              <label htmlFor="urgency" className="block text-sm font-semibold text-foreground mb-2">
                Urgency Level
              </label>
              <select
                id="urgency"
                name="urgency"
                value={formData.urgency}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-muted/50 border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              >
                <option value="low">Low - Can wait</option>
                <option value="medium">Medium - Soon as possible</option>
                <option value="high">High - Urgent</option>
              </select>
            </div>

            <div className="bg-primary/5 border border-primary/20 rounded-xl p-5">
              <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                <Wrench className="text-primary" size={18} />
                What happens next?
              </h3>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white text-xs flex items-center justify-center font-semibold">
                    1
                  </span>
                  <span>Your request will be broadcast to nearby mechanics</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white text-xs flex items-center justify-center font-semibold">
                    2
                  </span>
                  <span>Available mechanics will review and respond within minutes</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white text-xs flex items-center justify-center font-semibold">
                    3
                  </span>
                  <span>First mechanic to accept will be assigned to your job</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white text-xs flex items-center justify-center font-semibold">
                    4
                  </span>
                  <span>You can track the mechanic in real-time</span>
                </li>
              </ul>
            </div>

            <div className="flex gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate("/user-dashboard")}
                className="flex-1 px-6 py-3 bg-muted hover:bg-muted/80 text-foreground rounded-xl font-semibold transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!isFormValid()}
                className="flex-1 px-6 py-3 bg-primary hover:bg-primary/90 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Request"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default RequestPage
