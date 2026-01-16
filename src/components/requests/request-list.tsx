"use client"

import { useState } from "react"
import { mockRequests } from "@/data/requests"
import { formatDate } from "@/lib/helpers"
import { StatusChip } from "@/components/common/status-chip"
import { Table } from "@/components/common/table"
import { Modal } from "@/components/common/modal"
import { FulfillRequestForm } from "./fulfill-request-form"

export function RequestList() {
  const [requests, setRequests] = useState(mockRequests)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null)

  const selectedRequest = selectedRequestId ? requests.find((r) => r.id === selectedRequestId) : null

  const handleFulfillClick = (requestId: string) => {
    setSelectedRequestId(requestId)
    setIsModalOpen(true)
  }

  const handleFulfillSubmit = (evidenceId: string) => {
    setRequests((prev) =>
      prev.map((req) => (req.id === selectedRequestId ? { ...req, status: "fulfilled", evidenceId } : req)),
    )
    setIsModalOpen(false)
    setSelectedRequestId(null)
  }

  const columns = [
    { key: "docType", label: "Doc Type", width: "25%" },
    { key: "dueDate", label: "Due Date", width: "25%" },
    { key: "status", label: "Status", width: "25%" },
    { key: "actions", label: "Actions", width: "25%" },
  ]

  const tableData = requests.map((req) => ({
    id: req.id,
    docType: req.docType.charAt(0).toUpperCase() + req.docType.slice(1),
    dueDate: req.dueDate,
    status: req.status,
  }))

  const renderCell = (key: string, value: any, row: any) => {
    switch (key) {
      case "dueDate":
        return formatDate(value)
      case "status":
        return <StatusChip status={value} />
      case "actions":
        const request = requests.find((r) => r.id === row.id)
        return (
          <button
            onClick={() => handleFulfillClick(row.id)}
            disabled={request?.status === "fulfilled"}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${
              request?.status === "fulfilled"
                ? "bg-muted text-muted-foreground cursor-not-allowed"
                : "bg-primary text-primary-foreground hover:bg-primary/90"
            }`}
          >
            {request?.status === "fulfilled" ? "Fulfilled" : "Fulfill"}
          </button>
        )
      default:
        return value
    }
  }

  return (
    <div className="space-y-6">
      <Table columns={columns} data={tableData} renderCell={renderCell} />

      {/* Fulfill Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Fulfill Request">
        {selectedRequest && (
          <FulfillRequestForm
            request={selectedRequest}
            onSubmit={handleFulfillSubmit}
            onClose={() => setIsModalOpen(false)}
          />
        )}
      </Modal>
    </div>
  )
}
