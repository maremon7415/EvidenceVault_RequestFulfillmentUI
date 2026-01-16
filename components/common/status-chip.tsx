"use client"

import {
  CheckCircle2,
  AlertCircle,
  Clock,
  CheckCheck,
  AlertTriangle
} from "lucide-react"

interface StatusChipProps {
  status: "valid" | "expired" | "pending" | "fulfilled"
  label?: string
  showIcon?: boolean
}

export function StatusChip({ status, label, showIcon = true }: StatusChipProps) {
  const statusConfig = {
    valid: {
      style: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
      icon: CheckCircle2,
      defaultLabel: "Valid",
    },
    expired: {
      style: "bg-rose-500/15 text-rose-700 dark:text-rose-400 border-rose-500/20",
      icon: AlertCircle,
      defaultLabel: "Expired",
    },
    pending: {
      style: "bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-500/20",
      icon: Clock,
      defaultLabel: "Pending",
    },
    fulfilled: {
      style: "bg-blue-500/15 text-blue-700 dark:text-blue-400 border-blue-500/20",
      icon: CheckCheck,
      defaultLabel: "Fulfilled",
    },
  }

  // Fallback for unknown statuses just in case
  const config = statusConfig[status] || {
    style: "bg-muted text-muted-foreground border-border",
    icon: AlertTriangle,
    defaultLabel: status,
  }

  const Icon = config.icon

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border
        transition-colors duration-200 cursor-default select-none
        ${config.style}
      `}
    >
      {showIcon && (
        <Icon
          size={12}
          className={status === 'pending' ? 'animate-pulse' : ''}
          strokeWidth={2.5}
        />
      )}
      <span>{label || config.defaultLabel}</span>
    </span>
  )
}