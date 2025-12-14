"use client"

import { FiMapPin, FiClock, FiCheckCircle, FiAlertCircle, FiTool } from "react-icons/fi"

const RequestCard = ({ request, onClick }) => {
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

  return (
    <div
      onClick={onClick}
      className="bg-card border border-border hover:border-primary rounded-xl p-6 cursor-pointer transition-all"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <FiTool className="text-primary text-xl" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-1">{request.issue}</h3>
            <p className="text-sm text-muted-foreground flex items-center gap-2">
              <FiMapPin className="flex-shrink-0" />
              {request.location?.address}
            </p>
          </div>
        </div>

        <div
          className={`px-3 py-1 rounded-full text-sm font-medium border flex items-center gap-2 ${getStatusColor(request.status)}`}
        >
          {getStatusIcon(request.status)}
          {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
        </div>
      </div>

      <div className="text-sm text-muted-foreground">{new Date(request.createdAt).toLocaleString()}</div>
    </div>
  )
}

export default RequestCard
