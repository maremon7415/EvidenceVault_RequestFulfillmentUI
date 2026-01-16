"use client"

import type { ReactNode } from "react"
import { X } from "lucide-react"

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: ReactNode
  actionButton?: {
    label: string
    onClick: () => void
    variant?: "primary" | "secondary"
  }
}

export function Modal({ isOpen, onClose, title, children, actionButton }: ModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-md rounded-lg border border-border bg-card p-6 shadow-lg">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-card-foreground">{title}</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="mb-6">{children}</div>

        {/* Footer */}
        {actionButton && (
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-border rounded-md text-sm font-medium hover:bg-muted transition"
            >
              Cancel
            </button>
            <button
              onClick={actionButton.onClick}
              className={`flex-1 px-4 py-2 rounded-md text-sm font-medium text-white transition ${
                actionButton.variant === "secondary"
                  ? "bg-secondary hover:bg-secondary/90"
                  : "bg-primary hover:bg-primary/90"
              }`}
            >
              {actionButton.label}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
