"use client"

import { useEffect, type ReactNode } from "react"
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
  // Prevent scrolling on the body when modal is open (Best Practice)
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  // Close on Escape key (Best Practice)
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleEsc)
    return () => window.removeEventListener("keydown", handleEsc)
  }, [onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop with Blur and Fade Animation */}
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-sm transition-all duration-100 animate-in fade-in"
        onClick={onClose}
      />

      {/* Modal Container with Zoom/Slide Animation */}
      <div className="fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border border-border bg-card p-6 shadow-2xl duration-200 sm:rounded-xl animate-in fade-in zoom-in-95 slide-in-from-bottom-2">

        {/* Header */}
        <div className="flex flex-col space-y-1.5 text-center sm:text-left pr-8">
          <h2 className="text-lg font-semibold leading-none tracking-tight text-card-foreground">
            {title}
          </h2>
          {/* We could add a description prop here later if needed */}
        </div>

        {/* Close Button (Absolute positioned for consistency) */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
        >
          <X size={18} />
          <span className="sr-only">Close</span>
        </button>

        {/* Content - Scrollable if too tall */}
        <div className="max-h-[80vh] overflow-y-auto pr-1">
          {children}
        </div>

        {/* Footer (Preserved your logic, currently hidden as per your code) */}
        {actionButton && (
          <div className="flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 pt-2">
            <button
              onClick={onClose}
              className="mt-2 sm:mt-0 px-4 py-2 border border-border rounded-md text-sm font-medium hover:bg-muted transition focus-visible:ring-2 focus-visible:ring-ring"
            >
              Cancel
            </button>
            <button
              onClick={actionButton.onClick}
              className={`px-4 py-2 rounded-md text-sm font-medium text-primary-foreground shadow transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring ${actionButton.variant === "secondary"
                ? "bg-secondary text-secondary-foreground hover:bg-secondary/80"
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