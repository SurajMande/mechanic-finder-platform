import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import { getUser, isAuthenticated } from "./utils/auth"
import { Toaster } from "react-hot-toast"

import LandingPage from "./screens/LandingPage"
import Login from "./screens/Login"
import Signup from "./screens/Signup"
import UserDashboard from "./screens/UserDashboard"
import MechanicDashboard from "./screens/MechanicDashboard"
import RequestPage from "./screens/RequestPage"
import TrackMechanic from "./screens/TrackMechanic"

// Protected Route Component
const ProtectedRoute = ({ children, allowedRole }) => {
  const authenticated = isAuthenticated()
  const user = getUser()

  if (!authenticated) {
    return <Navigate to="/login" replace />
  }

  if (allowedRole && user?.role !== allowedRole) {
    return <Navigate to={user?.role === "mechanic" ? "/mechanic-dashboard" : "/user-dashboard"} replace />
  }

  return children
}

const PublicRoute = ({ children }) => {
  const authenticated = isAuthenticated()
  const user = getUser()

  if (authenticated) {
    // Redirect to appropriate dashboard based on role
    return <Navigate to={user?.role === "mechanic" ? "/mechanic-dashboard" : "/user-dashboard"} replace />
  }

  return children
}

function App() {
  return (
    <Router>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#fff",
            color: "#000",
          },
          success: {
            iconTheme: {
              primary: "#10b981",
              secondary: "#fff",
            },
          },
          error: {
            iconTheme: {
              primary: "#ef4444",
              secondary: "#fff",
            },
          },
        }}
      />
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path="/signup"
          element={
            <PublicRoute>
              <Signup />
            </PublicRoute>
          }
        />

        <Route
          path="/user-dashboard"
          element={
            <ProtectedRoute allowedRole="user">
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/mechanic-dashboard"
          element={
            <ProtectedRoute allowedRole="mechanic">
              <MechanicDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/request"
          element={
            <ProtectedRoute allowedRole="user">
              <RequestPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/track"
          element={
            <ProtectedRoute allowedRole="user">
              <TrackMechanic />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App
