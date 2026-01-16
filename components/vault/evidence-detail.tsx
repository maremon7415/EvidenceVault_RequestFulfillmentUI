"use client"

import { useState } from "react"
import {
  Calendar,
  Clock,
  FileText,
  HardDrive,
  History,
  Upload,
  User,
  FileCheck
} from "lucide-react"
import { mockEvidence } from "@/data/evidence"
import { formatDate } from "@/lib/helpers"
import { StatusChip } from "@/components/common/status-chip"
import { Modal } from "@/components/common/modal"
import { UploadVersionForm } from "./upload-version-form"

interface EvidenceDetailProps {
  id: string
}

export function EvidenceDetail({ id }: EvidenceDetailProps) {
  const evidence = mockEvidence.find((e) => e.id === id)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [versions, setVersions] = useState(evidence?.versions || [])
  const [lastUpdated, setLastUpdated] = useState(evidence?.lastUpdated || "")

  if (!evidence) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-muted-foreground">
        <FileText className="h-12 w-12 mb-4 opacity-20" />
        <p className="text-lg font-medium">Evidence not found</p>
      </div>
    )
  }

  const handleUploadVersion = (notes: string, expiryDate?: string, fileName?: string) => {
    const newVersion = {
      id: `v-${Date.now()}`,
      version: `v${versions.length + 1}`,
      uploadedAt: new Date().toISOString().split("T")[0],
      uploadedBy: "Current User",
      notes,
      fileSize: "2.1 MB",
    }

    setVersions([...versions, newVersion])
    setLastUpdated(new Date().toISOString().split("T")[0])
    setIsModalOpen(false)
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

      {/* Evidence Header & Metadata Card */}
      <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
        {/* Card Header */}
        <div className="border-b border-border bg-muted/40 p-6 flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold tracking-tight text-foreground">{evidence.name}</h1>
              <StatusChip status={evidence.status} />
            </div>
            <p className="text-sm text-muted-foreground flex items-center gap-2">
              <span className="font-mono text-xs bg-muted px-2 py-0.5 rounded border border-border">ID: {evidence.id}</span>
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 transition-all duration-200 text-sm font-medium"
          >
            <Upload size={16} />
            Upload New Version
          </button>
        </div>

        {/* Card Body (Grid) */}
        <div className="p-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
              <FileCheck size={20} />
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-0.5">Type</p>
              <p className="font-medium text-foreground">{evidence.type.charAt(0).toUpperCase() + evidence.type.slice(1)}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <Calendar size={20} />
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-0.5">Expiry Date</p>
              <p className="font-medium text-foreground">{evidence.expiryDate ? formatDate(evidence.expiryDate) : "—"}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400">
              <Clock size={20} />
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-0.5">Last Updated</p>
              <p className="font-medium text-foreground">{formatDate(lastUpdated)}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <HardDrive size={20} />
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-0.5">Total Versions</p>
              <p className="font-medium text-foreground">{versions.length} versions archived</p>
            </div>
          </div>
        </div>
      </div>

      {/* Versions Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 px-1">
          <History className="h-5 w-5 text-muted-foreground" />
          <h2 className="text-lg font-semibold text-foreground">Version History</h2>
        </div>

        <div className="grid gap-4">
          {versions.slice().reverse().map((version, index) => {
            const isLatest = index === 0;
            return (
              <div
                key={version.id}
                className={`relative group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border transition-all duration-200 ${isLatest
                  ? "bg-card border-border shadow-sm ring-1 ring-primary/10"
                  : "bg-muted/30 border-transparent hover:bg-card hover:border-border hover:shadow-sm"
                  }`}
              >
                {/* Left Side: Info */}
                <div className="flex items-start gap-4">
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${isLatest
                    ? "bg-primary/10 border-primary/20 text-primary"
                    : "bg-background border-border text-muted-foreground"
                    }`}>
                    <FileText size={18} />
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-foreground">{version.version}</h3>
                      {isLatest && (
                        <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">
                          Latest
                        </span>
                      )}
                      <span className="text-xs text-muted-foreground px-2 py-0.5 bg-muted rounded border border-border/50">
                        {version.fileSize}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} /> {formatDate(version.uploadedAt)}
                      </span>
                      <span className="flex items-center gap-1">
                        <User size={12} /> {version.uploadedBy}
                      </span>
                    </div>

                    {version.notes && (
                      <p className="mt-2 text-sm text-foreground/80 leading-relaxed max-w-2xl bg-muted/50 p-2 rounded-md border border-border/50">
                        {version.notes}
                      </p>
                    )}
                  </div>
                </div>

                {/* Right Side: Actions (Hidden grouping for potential future buttons) */}
                <div className="flex items-center gap-2 sm:self-center self-end opacity-0 group-hover:opacity-100 transition-opacity">
                  {/* Placeholder for download button if needed later */}
                  {/* <button className="p-2 hover:bg-muted rounded-md"><Download size={16} /></button> */}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Upload Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Upload New Version"
      // We handle submission in the form, so we don't need the default action button here unless the form needs external triggering
      >
        <UploadVersionForm onSubmit={handleUploadVersion} onClose={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  )
}