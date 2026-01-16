export interface Version {
  id: string
  version: string
  uploadedAt: string
  uploadedBy: string
  notes: string
  fileSize: string
}

export interface Evidence {
  id: string
  name: string
  type: string
  status: "valid" | "expired" | "pending"
  expiryDate?: string
  versions: Version[]
  lastUpdated: string
}

export const mockEvidence: Evidence[] = [
  {
    id: "ev-001",
    name: "ISO 27001 Certificate",
    type: "certificate",
    status: "valid",
    expiryDate: "2025-12-31",
    versions: [
      {
        id: "v-001",
        version: "v1",
        uploadedAt: "2024-01-15",
        uploadedBy: "John Doe",
        notes: "Initial ISO 27001 certification",
        fileSize: "2.4 MB",
      },
      {
        id: "v-002",
        version: "v2",
        uploadedAt: "2024-06-20",
        uploadedBy: "Jane Smith",
        notes: "Updated with audit findings",
        fileSize: "2.5 MB",
      },
    ],
    lastUpdated: "2024-06-20",
  },
  {
    id: "ev-002",
    name: "SOC 2 Type II Report",
    type: "report",
    status: "valid",
    expiryDate: "2025-08-15",
    versions: [
      {
        id: "v-003",
        version: "v1",
        uploadedAt: "2023-08-15",
        uploadedBy: "Mike Johnson",
        notes: "SOC 2 Type II audit completed",
        fileSize: "3.8 MB",
      },
    ],
    lastUpdated: "2023-08-15",
  },
  {
    id: "ev-003",
    name: "GDPR Compliance Statement",
    type: "document",
    status: "expired",
    expiryDate: "2024-01-01",
    versions: [
      {
        id: "v-004",
        version: "v1",
        uploadedAt: "2023-01-10",
        uploadedBy: "Sarah Williams",
        notes: "Initial GDPR compliance document",
        fileSize: "1.2 MB",
      },
    ],
    lastUpdated: "2023-01-10",
  },
  {
    id: "ev-004",
    name: "Penetration Test Results",
    type: "report",
    status: "valid",
    expiryDate: "2025-03-20",
    versions: [
      {
        id: "v-005",
        version: "v1",
        uploadedAt: "2024-03-20",
        uploadedBy: "Alex Chen",
        notes: "Annual penetration testing report",
        fileSize: "4.1 MB",
      },
    ],
    lastUpdated: "2024-03-20",
  },
  {
    id: "ev-005",
    name: "Privacy Policy",
    type: "document",
    status: "pending",
    versions: [
      {
        id: "v-006",
        version: "v1",
        uploadedAt: "2024-11-01",
        uploadedBy: "Emma Davis",
        notes: "Updated privacy policy for review",
        fileSize: "0.8 MB",
      },
    ],
    lastUpdated: "2024-11-01",
  },
  {
    id: "ev-006",
    name: "Business Continuity Plan",
    type: "document",
    status: "valid",
    expiryDate: "2026-06-30",
    versions: [
      {
        id: "v-007",
        version: "v1",
        uploadedAt: "2024-06-15",
        uploadedBy: "Tom Brown",
        notes: "BCP for 2024-2026",
        fileSize: "2.9 MB",
      },
    ],
    lastUpdated: "2024-06-15",
  },
]
