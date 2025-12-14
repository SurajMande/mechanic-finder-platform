"use client"
import { Link, useNavigate } from "react-router-dom"
import { FiTool, FiLogOut, FiUser, FiGrid, FiHome } from "react-icons/fi"
import { isAuthenticated, getUser, logout } from "../utils/auth"

const Navbar = () => {
  const navigate = useNavigate()
  const authenticated = isAuthenticated()
  const user = getUser()

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <nav className="glass glass-border sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
              <FiTool className="text-white text-xl" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-foreground leading-none">MechanicFinder</span>
              <span className="text-xs text-muted-foreground">On-Demand Service</span>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            {authenticated ? (
              <>
                <Link
                  to="/"
                  className="flex items-center gap-2 px-3 py-2 text-foreground hover:text-primary hover:bg-muted rounded-lg transition-all"
                >
                  <FiHome className="text-lg" />
                  <span className="hidden sm:inline text-sm font-medium">Home</span>
                </Link>
                <Link
                  to={user?.role === "user" ? "/user-dashboard" : "/mechanic-dashboard"}
                  className="flex items-center gap-2 px-3 py-2 text-foreground hover:text-primary hover:bg-muted rounded-lg transition-all"
                >
                  <FiGrid className="text-lg" />
                  <span className="hidden sm:inline text-sm font-medium">Dashboard</span>
                </Link>
                <div className="h-6 w-px bg-border mx-1"></div>
                <div className="flex items-center gap-2 px-3 py-2 bg-muted rounded-lg">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                    <FiUser className="text-white text-sm" />
                  </div>
                  <div className="hidden md:block">
                    <div className="text-sm font-semibold text-foreground leading-none">{user?.name}</div>
                    <div className="text-xs text-muted-foreground capitalize">{user?.role}</div>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 bg-foreground/5 hover:bg-foreground/10 text-foreground rounded-lg transition-all"
                >
                  <FiLogOut className="text-lg" />
                  <span className="hidden sm:inline text-sm font-medium">Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-foreground hover:text-primary hover:bg-muted rounded-lg font-medium transition-all"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-5 py-2 bg-gradient-to-r from-primary to-secondary hover:shadow-lg text-white rounded-lg font-semibold transition-all"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
