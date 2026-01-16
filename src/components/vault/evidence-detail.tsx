"use client"

import { useState } from "react"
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
    return <div className="text-center py-8">Evidence not found</div>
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
    <div className="space-y-8">
      {/* Evidence Metadata */}
      <div className="border border-border rounded-lg p-6">
        <h1 className="text-2xl font-bold mb-6">{evidence.name}</h1>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Type</p>
            <p className="font-medium">{evidence.type.charAt(0).toUpperCase() + evidence.type.slice(1)}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-1">Status</p>
            <StatusChip status={evidence.status} />
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-1">Expiry Date</p>
            <p className="font-medium">{evidence.expiryDate ? formatDate(evidence.expiryDate) : "—"}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-1">Last Updated</p>
            <p className="font-medium">{formatDate(lastUpdated)}</p>
          </div>
        </div>
      </div>

      {/* Versions */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Versions</h2>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition text-sm font-medium"
          >
            Upload New Version
          </button>
        </div>

        <div className="space-y-3">
          {versions.map((version) => (
            <div key={version.id} className="border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold">{version.version}</h3>
                <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">{version.fileSize}</span>
              </div>

              <p className="text-sm text-muted-foreground mb-2">
                Uploaded on {formatDate(version.uploadedAt)} by {version.uploadedBy}
              </p>

              <p className="text-sm">{version.notes}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Upload Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Upload New Version"
        actionButton={{
          label: "Upload",
          onClick: () => {
            // Form handles submission via callback
          },
        }}
      >
        <UploadVersionForm onSubmit={handleUploadVersion} onClose={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  )
}
