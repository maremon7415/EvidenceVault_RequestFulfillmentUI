"use client"

import type React from "react"
import { useState } from "react"
import {
  Database,
  Plus,
  FileText,
  Search,
  CheckCircle2,
  AlertCircle
} from "lucide-react"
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
        // In real app: use toast
        alert("Please select evidence")
        return
      }
      onSubmit(selectedEvidenceId)
    } else {
      if (!newDocName.trim()) {
        alert("Please enter document name")
        return
      }
      // Placeholder logic
      alert("New document would be created: " + newDocName)
      onClose()
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 mt-2">

      {/* Option Selection Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label
          className={`relative flex flex-col items-center justify-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 ${option === "existing"
            ? "border-primary bg-primary/5 ring-1 ring-primary/20"
            : "border-border hover:border-primary/50 hover:bg-muted/30"
            }`}
        >
          <input
            type="radio"
            name="option"
            value="existing"
            checked={option === "existing"}
            onChange={() => setOption("existing")}
            className="sr-only"
          />
          <div className={`p-2 rounded-full mb-2 transition-colors ${option === "existing" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
            <Database size={20} />
          </div>
          <span className={`text-sm font-semibold ${option === "existing" ? "text-primary" : "text-foreground"}`}>Select from Vault</span>
          <span className="text-xs text-muted-foreground mt-1 text-center">Use an existing file</span>

          {option === "existing" && (
            <div className="absolute top-2 right-2 text-primary">
              <CheckCircle2 size={16} />
            </div>
          )}
        </label>

        <label
          className={`relative flex flex-col items-center justify-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 ${option === "new"
            ? "border-primary bg-primary/5 ring-1 ring-primary/20"
            : "border-border hover:border-primary/50 hover:bg-muted/30"
            }`}
        >
          <input
            type="radio"
            name="option"
            value="new"
            checked={option === "new"}
            onChange={() => setOption("new")}
            className="sr-only"
          />
          <div className={`p-2 rounded-full mb-2 transition-colors ${option === "new" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
            <Plus size={20} />
          </div>
          <span className={`text-sm font-semibold ${option === "new" ? "text-primary" : "text-foreground"}`}>Create New</span>
          <span className="text-xs text-muted-foreground mt-1 text-center">Upload fresh evidence</span>

          {option === "new" && (
            <div className="absolute top-2 right-2 text-primary">
              <CheckCircle2 size={16} />
            </div>
          )}
        </label>
      </div>

      {/* Dynamic Content Area */}
      <div className="min-h-[160px]">
        {option === "existing" && (
          <div className="animate-in fade-in slide-in-from-left-2 duration-300 space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-foreground uppercase tracking-wider">
                Select Evidence
              </label>

              {matchingEvidence.length > 0 ? (
                <div className="relative">
                  <select
                    value={selectedEvidenceId}
                    onChange={(e) => setSelectedEvidenceId(e.target.value)}
                    className="w-full h-10 px-3 pl-9 rounded-lg border border-input bg-background text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-transparent transition-shadow cursor-pointer appearance-none"
                  >
                    <option value="">Choose matching document...</option>
                    {matchingEvidence.map((ev) => (
                      <option key={ev.id} value={ev.id}>
                        {ev.name} (ID: {ev.id})
                      </option>
                    ))}
                  </select>
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  {/* Custom dropdown arrow could go here */}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center p-6 border border-dashed border-border rounded-xl bg-muted/20 text-center">
                  <div className="p-2 bg-amber-500/10 text-amber-600 rounded-full mb-2">
                    <AlertCircle size={20} />
                  </div>
                  <p className="text-sm font-medium text-foreground">No matching evidence found</p>
                  <p className="text-xs text-muted-foreground mt-1 max-w-[200px]">
                    We couldn't find any "<b>{request.docType}</b>" files in your vault.
                  </p>
                  <button
                    type="button"
                    onClick={() => setOption("new")}
                    className="mt-3 text-xs text-primary font-medium hover:underline"
                  >
                    Switch to Create New &rarr;
                  </button>
                </div>
              )}
            </div>

            {matchingEvidence.length > 0 && (
              <p className="text-xs text-muted-foreground">
                Showing only documents matching type: <span className="font-mono text-foreground">{request.docType}</span>
              </p>
            )}
          </div>
        )}

        {option === "new" && (
          <div className="animate-in fade-in slide-in-from-right-2 duration-300 space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-foreground uppercase tracking-wider flex items-center gap-1">
                Document Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={newDocName}
                  onChange={(e) => setNewDocName(e.target.value)}
                  placeholder="e.g. Q3 Financial Report 2025"
                  className="w-full h-10 pl-9 pr-3 rounded-lg border border-input bg-background text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-transparent transition-shadow"
                />
                <FileText className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-foreground uppercase tracking-wider">
                Notes
              </label>
              <textarea
                value={newDocNotes}
                onChange={(e) => setNewDocNotes(e.target.value)}
                placeholder="Add context for this document..."
                className="w-full p-3 rounded-lg border border-input bg-background text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-transparent resize-none h-20"
              />
            </div>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="flex items-center gap-3 pt-4 border-t border-border">
        <button
          type="button"
          onClick={onClose}
          className="flex-1 h-10 px-4 rounded-lg border border-border bg-background hover:bg-muted/50 text-sm font-medium text-foreground transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={option === "existing" && !selectedEvidenceId}
          className="flex-1 h-10 px-4 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium shadow-sm transition-all"
        >
          {option === "existing" ? "Link Evidence" : "Create & Link"}
        </button>
      </div>
    </form>
  )
}