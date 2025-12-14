"use client"

import { useState, useEffect } from "react"
import {
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiTool,
  FiLock,
  FiTrash2,
  FiSave,
  FiAlertCircle,
  FiCheckCircle,
} from "react-icons/fi"
import axios from "axios"
import config from "../config"
import { getAuthHeaders, getUser, setUser, logout } from "../utils/auth"

const ProfileForm = () => {
  const currentUser = getUser()
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    vehicleInfo: {
      make: "",
      model: "",
      year: "",
      plateNumber: "",
    },
    specialization: [],
    yearsOfExperience: 0,
  })
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const response = await axios.get(`${config.API_BASE_URL}/auth/profile`, {
        headers: getAuthHeaders(),
      })
      setFormData({
        name: response.data.name || "",
        phone: response.data.phone || "",
        address: response.data.address || "",
        vehicleInfo: response.data.vehicleInfo || {
          make: "",
          model: "",
          year: "",
          plateNumber: "",
        },
        specialization: response.data.specialization || [],
        yearsOfExperience: response.data.yearsOfExperience || 0,
      })
    } catch (error) {
      console.error("Error fetching profile:", error)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    if (name.startsWith("vehicle.")) {
      const field = name.split(".")[1]
      setFormData({
        ...formData,
        vehicleInfo: {
          ...formData.vehicleInfo,
          [field]: value,
        },
      })
    } else {
      setFormData({
        ...formData,
        [name]: value,
      })
    }
    setError("")
    setSuccess("")
  }

  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    })
    setError("")
    setSuccess("")
  }

  const handleUpdateProfile = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSuccess("")

    try {
      const response = await axios.put(`${config.API_BASE_URL}/user/profile`, formData, {
        headers: getAuthHeaders(),
      })

      // Update local storage
      const updatedUser = { ...currentUser, ...response.data.user }
      setUser(updatedUser)

      setSuccess("Profile updated successfully!")
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update profile")
    } finally {
      setLoading(false)
    }
  }

  const handleChangePassword = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSuccess("")

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError("New passwords do not match")
      setLoading(false)
      return
    }

    if (passwordData.newPassword.length < 6) {
      setError("New password must be at least 6 characters")
      setLoading(false)
      return
    }

    try {
      await axios.put(
        `${config.API_BASE_URL}/user/change-password`,
        {
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword,
        },
        {
          headers: getAuthHeaders(),
        },
      )

      setSuccess("Password changed successfully!")
      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      })
    } catch (err) {
      setError(err.response?.data?.message || "Failed to change password")
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteAccount = async () => {
    try {
      await axios.delete(`${config.API_BASE_URL}/user/account`, {
        headers: getAuthHeaders(),
      })
      logout()
    } catch (error) {
      setError("Failed to delete account")
    }
  }

  return (
    <div className="space-y-6">
      {/* Alert Messages */}
      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-start gap-3">
          <FiAlertCircle className="text-red-500 flex-shrink-0 mt-0.5" />
          <p className="text-red-500 text-sm">{error}</p>
        </div>
      )}

      {success && (
        <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg flex items-start gap-3">
          <FiCheckCircle className="text-accent flex-shrink-0 mt-0.5" />
          <p className="text-accent text-sm">{success}</p>
        </div>
      )}

      {/* Profile Information */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h3 className="text-xl font-semibold text-foreground mb-6">Profile Information</h3>

        <form onSubmit={handleUpdateProfile} className="space-y-5">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
              Full Name
            </label>
            <div className="relative">
              <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
              Email Address
            </label>
            <div className="relative">
              <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="email"
                id="email"
                value={currentUser?.email}
                disabled
                className="w-full pl-10 pr-4 py-3 bg-muted border border-border rounded-lg text-muted-foreground cursor-not-allowed"
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1">Email cannot be changed</p>
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
              Phone Number
            </label>
            <div className="relative">
              <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label htmlFor="address" className="block text-sm font-medium text-foreground mb-2">
              Address
            </label>
            <div className="relative">
              <FiMapPin className="absolute left-3 top-3 text-muted-foreground" />
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows={3}
                className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              />
            </div>
          </div>

          {/* Vehicle Info for Users */}
          {currentUser?.role === "user" && (
            <div className="space-y-4 pt-4 border-t border-border">
              <h4 className="text-sm font-semibold text-foreground">Vehicle Information (Optional)</h4>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="vehicle.make" className="block text-sm font-medium text-foreground mb-2">
                    Make
                  </label>
                  <input
                    type="text"
                    id="vehicle.make"
                    name="vehicle.make"
                    value={formData.vehicleInfo.make}
                    onChange={handleChange}
                    placeholder="e.g., Toyota"
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="vehicle.model" className="block text-sm font-medium text-foreground mb-2">
                    Model
                  </label>
                  <input
                    type="text"
                    id="vehicle.model"
                    name="vehicle.model"
                    value={formData.vehicleInfo.model}
                    onChange={handleChange}
                    placeholder="e.g., Camry"
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="vehicle.year" className="block text-sm font-medium text-foreground mb-2">
                    Year
                  </label>
                  <input
                    type="text"
                    id="vehicle.year"
                    name="vehicle.year"
                    value={formData.vehicleInfo.year}
                    onChange={handleChange}
                    placeholder="e.g., 2020"
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="vehicle.plateNumber" className="block text-sm font-medium text-foreground mb-2">
                    Plate Number
                  </label>
                  <input
                    type="text"
                    id="vehicle.plateNumber"
                    name="vehicle.plateNumber"
                    value={formData.vehicleInfo.plateNumber}
                    onChange={handleChange}
                    placeholder="e.g., ABC1234"
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Mechanic Info */}
          {currentUser?.role === "mechanic" && (
            <div className="space-y-4 pt-4 border-t border-border">
              <h4 className="text-sm font-semibold text-foreground">Professional Information</h4>

              <div>
                <label htmlFor="yearsOfExperience" className="block text-sm font-medium text-foreground mb-2">
                  Years of Experience
                </label>
                <div className="relative">
                  <FiTool className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="number"
                    id="yearsOfExperience"
                    name="yearsOfExperience"
                    value={formData.yearsOfExperience}
                    onChange={handleChange}
                    min="0"
                    className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-primary hover:bg-primary/90 disabled:bg-primary/50 text-primary-foreground rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
          >
            <FiSave />
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>

      {/* Change Password */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h3 className="text-xl font-semibold text-foreground mb-6">Change Password</h3>

        <form onSubmit={handleChangePassword} className="space-y-5">
          <div>
            <label htmlFor="currentPassword" className="block text-sm font-medium text-foreground mb-2">
              Current Password
            </label>
            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="password"
                id="currentPassword"
                name="currentPassword"
                value={passwordData.currentPassword}
                onChange={handlePasswordChange}
                className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label htmlFor="newPassword" className="block text-sm font-medium text-foreground mb-2">
              New Password
            </label>
            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="password"
                id="newPassword"
                name="newPassword"
                value={passwordData.newPassword}
                onChange={handlePasswordChange}
                className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-foreground mb-2">
              Confirm New Password
            </label>
            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={passwordData.confirmPassword}
                onChange={handlePasswordChange}
                className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-secondary hover:bg-secondary/90 disabled:bg-secondary/50 text-secondary-foreground rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
          >
            <FiLock />
            {loading ? "Changing..." : "Change Password"}
          </button>
        </form>
      </div>

      {/* Delete Account */}
      <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-red-500 mb-2">Danger Zone</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Once you delete your account, there is no going back. Please be certain.
        </p>

        {!showDeleteConfirm ? (
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors flex items-center gap-2"
          >
            <FiTrash2 />
            Delete Account
          </button>
        ) : (
          <div className="space-y-3">
            <p className="text-sm font-medium text-foreground">Are you absolutely sure?</p>
            <div className="flex gap-3">
              <button
                onClick={handleDeleteAccount}
                className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors"
              >
                Yes, Delete My Account
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-6 py-3 bg-muted hover:bg-muted/80 text-foreground rounded-lg font-semibold transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProfileForm
