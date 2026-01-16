"use client"

import { useState } from "react"
import {
  Calendar,
  FileText,
  CheckCircle2,
  ArrowRight,
  Inbox
} from "lucide-react"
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
    { key: "docType", label: "Requested Document", width: "30%" },
    { key: "dueDate", label: "Due Date", width: "25%" },
    { key: "status", label: "Status", width: "20%" },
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
      case "docType":
        return (
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-md bg-primary/10 text-primary">
              <FileText size={14} />
            </div>
            <span className="font-medium text-foreground">{value}</span>
          </div>
        )
      case "dueDate":
        return (
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Calendar size={14} />
            <span>{formatDate(value)}</span>
          </div>
        )
      case "status":
        return <StatusChip status={value} />
      case "actions":
        const request = requests.find((r) => r.id === row.id)
        const isFulfilled = request?.status === "fulfilled"

        return (
          <button
            onClick={() => handleFulfillClick(row.id)}
            disabled={isFulfilled}
            className={`
              group relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200
              ${isFulfilled
                ? "bg-muted/50 text-muted-foreground cursor-default border border-transparent"
                : "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 hover:shadow-md hover:-translate-y-0.5"
              }
            `}
          >
            {isFulfilled ? (
              <>
                <CheckCircle2 size={14} className="text-emerald-500" />
                <span>Fulfilled</span>
              </>
            ) : (
              <>
                <span>Fulfill Request</span>
                <ArrowRight size={14} className="opacity-70 group-hover:translate-x-0.5 transition-transform" />
              </>
            )}
          </button>
        )
      default:
        return value
    }
  }

  return (
    <div className="space-y-6">

      {/* Header / Context */}
      <div className="flex items-center justify-between px-1">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Inbox className="h-5 w-5 text-muted-foreground" />
            Buyer Requests
          </h3>
          <p className="text-sm text-muted-foreground">
            Pending document requests from external buyers.
          </p>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
        <Table columns={columns} data={tableData} renderCell={renderCell} />
      </div>

      {/* Fulfill Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Fulfill Request"
      >
        {selectedRequest && (
          <div className="pt-2">
            {/* Context Banner inside Modal */}
            <div className="mb-6 p-3 bg-muted/50 border border-border/50 rounded-lg text-sm flex gap-3 items-start">
              <div className="p-1 bg-background rounded-md shadow-sm text-primary shrink-0">
                <FileText size={16} />
              </div>
              <div>
                <p className="text-muted-foreground text-xs uppercase tracking-wide font-semibold">Requesting</p>
                <p className="font-medium text-foreground">{selectedRequest.docType.charAt(0).toUpperCase() + selectedRequest.docType.slice(1)}</p>
              </div>
              <div className="ml-auto text-right">
                <p className="text-muted-foreground text-xs uppercase tracking-wide font-semibold">Due</p>
                <p className="font-medium text-foreground">{formatDate(selectedRequest.dueDate)}</p>
              </div>
            </div>

            <FulfillRequestForm
              request={selectedRequest}
              onSubmit={handleFulfillSubmit}
              onClose={() => setIsModalOpen(false)}
            />
          </div>
        )}
      </Modal>
    </div>
  )
}