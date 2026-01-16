"use client"

import type React from "react"

import { useState } from "react"
import type { Request } from "@/data/requests"
import { mockEvidence } from "@/data/evidence"

interface FulfillRequestFormProps {
  request: Request
  onSubmit: (evidenceId: string) => void
  onClose: () => void
}

export function FulfillRequestForm({ request, onSubmit, onClose }: FulfillRequestFormProps) {
  const [option, setOption] = useState<"existing" | "new">("existing")
  const [selectedEvidenceId, setSelectedEvidenceId] = useState("")
  const [newDocName, setNewDocName] = useState("")
  const [newDocNotes, setNewDocNotes] = useState("")

  const matchingEvidence = mockEvidence.filter((e) => e.type === request.docType)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (option === "existing") {
      if (!selectedEvidenceId) {
        alert("Please select evidence")
        return
      }
      onSubmit(selectedEvidenceId)
    } else {
      if (!newDocName.trim()) {
        alert("Please enter document name")
        return
      }
      // In a real app, this would create new evidence
      // For now, we just use a placeholder ID
      alert("New document would be created: " + newDocName)
      onClose()
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Option Selection */}
      <div className="space-y-3">
        <label className="flex items-center gap-3 cursor-pointer p-3 border border-border rounded-md hover:bg-muted/50">
          <input
            type="radio"
            name="option"
            value="existing"
            checked={option === "existing"}
            onChange={(e) => setOption("existing")}
          />
          <span className="text-sm font-medium">Select existing evidence from vault</span>
        </label>

        <label className="flex items-center gap-3 cursor-pointer p-3 border border-border rounded-md hover:bg-muted/50">
          <input type="radio" name="option" value="new" checked={option === "new"} onChange={(e) => setOption("new")} />
          <span className="text-sm font-medium">Create new evidence</span>
        </label>
      </div>

      {/* Option A: Existing Evidence */}
      {option === "existing" && (
        <div>
          <label className="block text-sm font-medium mb-2">Select Evidence</label>
          {matchingEvidence.length > 0 ? (
            <select
              value={selectedEvidenceId}
              onChange={(e) => setSelectedEvidenceId(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm"
            >
              <option value="">Choose evidence...</option>
              {matchingEvidence.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.name}
                </option>
              ))}
            </select>
          ) : (
            <p className="text-sm text-muted-foreground">No matching evidence found</p>
          )}
        </div>
      )}

      {/* Option B: Create New */}
      {option === "new" && (
        <>
          <div>
            <label className="block text-sm font-medium mb-2">Document Name *</label>
            <input
              type="text"
              value={newDocName}
              onChange={(e) => setNewDocName(e.target.value)}
              placeholder="Enter document name..."
              className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Notes</label>
            <textarea
              value={newDocNotes}
              onChange={(e) => setNewDocNotes(e.target.value)}
              placeholder="Enter notes..."
              className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm"
              rows={2}
            />
          </div>
        </>
      )}

      {/* Submit Buttons */}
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
          Submit
        </button>
      </div>
    </form>
  )
}
