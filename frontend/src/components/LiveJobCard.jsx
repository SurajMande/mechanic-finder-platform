"use client"

import { FiMapPin, FiPhone, FiUser, FiTool, FiCheckCircle } from "react-icons/fi"

const LiveJobCard = ({ job, onUpdateStatus }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case "accepted":
        return "text-secondary bg-secondary/10 border-secondary/20"
      case "in-progress":
        return "text-accent bg-accent/10 border-accent/20"
      case "completed":
        return "text-green-500 bg-green-500/10 border-green-500/20"
      default:
        return "text-muted-foreground bg-muted/10 border-border"
    }
  }

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <FiTool className="text-primary text-xl" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">{job.issue}</h3>
            <div className="flex items-start gap-2 text-sm text-muted-foreground mb-1">
              <FiMapPin className="flex-shrink-0 mt-0.5" />
              <span>{job.location?.address}</span>
            </div>
          </div>
        </div>

        <div
          className={`px-3 py-1 rounded-full text-sm font-medium border flex items-center gap-2 ${getStatusColor(job.status)}`}
        >
          {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
        </div>
      </div>

      {/* Customer Info */}
      <div className="bg-background rounded-lg p-4 mb-6">
        <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <FiUser className="text-primary" />
          Customer Information
        </h4>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <div className="text-xs text-muted-foreground mb-1">Name</div>
            <div className="text-sm font-medium text-foreground">{job.userId?.name}</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground mb-1">Phone</div>
            <a
              href={`tel:${job.userId?.phone}`}
              className="text-sm font-medium text-primary hover:underline flex items-center gap-1"
            >
              <FiPhone size={12} />
              {job.userId?.phone}
            </a>
          </div>
          {job.userId?.vehicleInfo && (
            <>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Vehicle</div>
                <div className="text-sm font-medium text-foreground">
                  {job.userId.vehicleInfo.make} {job.userId.vehicleInfo.model}
                </div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Year / Plate</div>
                <div className="text-sm font-medium text-foreground">
                  {job.userId.vehicleInfo.year} • {job.userId.vehicleInfo.plateNumber || "N/A"}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Job Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        {job.status === "accepted" && (
          <button
            onClick={() => onUpdateStatus("in-progress")}
            className="flex-1 px-6 py-3 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
          >
            <FiTool />
            Start Working
          </button>
        )}

        {job.status === "in-progress" && (
          <button
            onClick={() => onUpdateStatus("completed")}
            className="flex-1 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
          >
            <FiCheckCircle />
            Mark as Completed
          </button>
        )}

        {job.status === "completed" && (
          <div className="text-center py-3 text-accent font-semibold">Job Completed Successfully!</div>
        )}
      </div>

      {/* Job Timeline */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="text-xs text-muted-foreground mb-3">Job Timeline</div>
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Request Created</span>
            <span className="text-foreground font-medium">{new Date(job.createdAt).toLocaleTimeString()}</span>
          </div>
          {job.responseTime && (
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Accepted At</span>
              <span className="text-foreground font-medium">{new Date(job.responseTime).toLocaleTimeString()}</span>
            </div>
          )}
          {job.status === "completed" && (
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Completed At</span>
              <span className="text-foreground font-medium">{new Date(job.updatedAt).toLocaleTimeString()}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default LiveJobCard
