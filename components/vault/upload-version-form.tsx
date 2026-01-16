"use client"

import type React from "react"
import { useState } from "react"
import { UploadCloud, Calendar, FileText, X, AlertCircle } from "lucide-react"

interface UploadVersionFormProps {
  onSubmit: (notes: string, expiryDate?: string, fileName?: string) => void
  onClose: () => void
}

export function UploadVersionForm({ onSubmit, onClose }: UploadVersionFormProps) {
  const [notes, setNotes] = useState("")
  const [expiryDate, setExpiryDate] = useState("")
  const [fileName, setFileName] = useState("") // Keeping state for future real implementation
  const [isDragging, setIsDragging] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!notes.trim()) {
      // In a real app, we'd use a toast here. Keeping your alert logic for now.
      alert("Notes are required")
      return
    }
    onSubmit(notes, expiryDate || undefined, fileName || undefined)
    setNotes("")
    setExpiryDate("")
    setFileName("")
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 mt-2">

      {/* File Upload Zone (Visual Mock) */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-foreground uppercase tracking-wider">
          Source File
        </label>
        <div
          className={`relative group border-2 border-dashed rounded-xl p-8 transition-all duration-200 text-center cursor-pointer ${isDragging
            ? "border-primary bg-primary/5"
            : "border-border hover:border-primary/50 hover:bg-muted/50"
            }`}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
          onDragLeave={() => setIsDragging(false)}
          onClick={() => setFileName("mock-file.pdf")} // Simulating file select
        >
          <div className="flex flex-col items-center gap-3">
            <div className={`p-3 rounded-full transition-colors ${fileName ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground group-hover:bg-background group-hover:shadow-sm"
              }`}>
              {fileName ? <FileText size={24} /> : <UploadCloud size={24} />}
            </div>

            <div className="space-y-1">
              <p className="text-sm font-medium text-foreground">
                {fileName || "Click to upload or drag and drop"}
              </p>
              <p className="text-xs text-muted-foreground">
                PDF, DOCX, or PNG up to 10MB
              </p>
            </div>
          </div>
          {/* Hidden mock input to satisfy form semantics if needed */}
          <input type="hidden" value={fileName} />
        </div>
      </div>

      <div className="grid gap-5">
        {/* Notes Field */}
        <div className="space-y-2">
          <div className="flex justify-between">
            <label className="text-xs font-semibold text-foreground uppercase tracking-wider flex items-center gap-1">
              Version Notes <span className="text-red-500 text-lg leading-none transform translate-y-1">*</span>
            </label>
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Required</span>
          </div>
          <div className="relative">
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Describe what changed in this version..."
              className="w-full min-h-[100px] px-3 py-3 rounded-lg border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-transparent resize-y transition-shadow"
              required
            />
            <div className="absolute right-3 top-3 pointer-events-none text-muted-foreground/30">
              <FileText size={16} />
            </div>
          </div>
        </div>

        {/* Expiry Date Field */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-foreground uppercase tracking-wider">
            Expiry Date
          </label>
          <div className="relative group">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
              <Calendar size={16} />
            </div>
            <input
              type="date"
              value={expiryDate}
              onChange={(e) => setExpiryDate(e.target.value)}
              className="w-full h-10 pl-10 pr-3 rounded-lg border border-input bg-background text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-transparent transition-shadow cursor-pointer"
            />
          </div>
          <p className="text-[10px] text-muted-foreground">
            Optional. Leave blank if this document does not expire.
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-3 pt-2">
        <button
          type="button"
          onClick={onClose}
          className="flex-1 h-10 px-4 rounded-lg border border-border bg-background hover:bg-muted/50 text-sm font-medium text-foreground transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 h-10 px-4 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 text-sm font-medium shadow-sm hover:shadow-md transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Upload Version
        </button>
      </div>
    </form>
  )
}