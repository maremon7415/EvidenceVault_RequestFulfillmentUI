export interface Request {
  id: string
  docType: string
  dueDate: string
  status: "pending" | "fulfilled"
  evidenceId?: string
}

export const mockRequests: Request[] = [
  {
    id: "req-001",
    docType: "certificate",
    dueDate: "2025-02-15",
    status: "pending",
  },
  {
    id: "req-002",
    docType: "report",
    dueDate: "2025-01-30",
    status: "pending",
  },
  {
    id: "req-003",
    docType: "document",
    dueDate: "2024-12-20",
    status: "fulfilled",
    evidenceId: "ev-003",
  },
  {
    id: "req-004",
    docType: "certificate",
    dueDate: "2025-03-10",
    status: "pending",
  },
]
