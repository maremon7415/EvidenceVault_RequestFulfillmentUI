"use client"

import type React from "react"

import { useState } from "react"

interface UploadVersionFormProps {
  onSubmit: (notes: string, expiryDate?: string, fileName?: string) => void
  onClose: () => void
}

export function UploadVersionForm({ onSubmit, onClose }: UploadVersionFormProps) {
  const [notes, setNotes] = useState("")
  const [expiryDate, setExpiryDate] = useState("")
  const [fileName, setFileName] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!notes.trim()) {
      alert("Notes are required")
      return
    }
    onSubmit(notes, expiryDate || undefined, fileName || undefined)
    setNotes("")
    setExpiryDate("")
    setFileName("")
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">Notes *</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Enter version notes..."
          className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm"
          rows={3}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Expiry Date</label>
        <input
          type="date"
          value={expiryDate}
          onChange={(e) => setExpiryDate(e.target.value)}
          className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">File</label>
        <input
          type="text"
          placeholder="File upload (mock)"
          className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm"
          readOnly
        />
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={onClose}
          className="flex-1 px-4 py-2 border border-border rounded-md text-sm font-medium hover:bg-muted transition"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 px-4 py-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition text-sm font-medium"
        >
          Upload
        </button>
      </div>
    </form>
  )
}
