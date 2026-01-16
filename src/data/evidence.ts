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
    id: "syn-0001",
    name: "ISO 27001 Certificate",
    type: "certificate",
    status: "valid",
    expiryDate: "2025-12-31",
    versions: [
      {
        id: "v-0001",
        version: "v1",
        uploadedAt: "2024-01-15",
        uploadedBy: "John Doe",
        notes: "Initial ISO 27001 certification",
        fileSize: "2.4 MB",
      },
      {
        id: "v-0002",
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
    id: "syn-0002",
    name: "SOC 2 Type II Report",
    type: "report",
    status: "valid",
    expiryDate: "2025-08-15",
    versions: [
      {
        id: "v-0003",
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
    id: "syn-0003",
    name: "GDPR Compliance Statement",
    type: "document",
    status: "expired",
    expiryDate: "2024-01-01",
    versions: [
      {
        id: "v-0004",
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
    id: "syn-0004",
    name: "Penetration Test Results",
    type: "report",
    status: "valid",
    expiryDate: "2025-03-20",
    versions: [
      {
        id: "v-0005",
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
    id: "syn-0005",
    name: "Privacy Policy",
    type: "document",
    status: "pending",
    versions: [
      {
        id: "v-0006",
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
    id: "syn-0006",
    name: "Business Continuity Plan",
    type: "document",
    status: "valid",
    expiryDate: "2026-06-30",
    versions: [
      {
        id: "v-0007",
        version: "v1",
        uploadedAt: "2024-06-15",
        uploadedBy: "Tom Brown",
        notes: "BCP for 2024-2026",
        fileSize: "2.9 MB",
      },
    ],
    lastUpdated: "2024-06-15",
  },
  {
    id: "syn-0007",
    name: "PCI DSS Attestation",
    type: "certificate",
    status: "valid",
    expiryDate: "2025-09-30",
    versions: [
      {
        id: "v-0008",
        version: "v1",
        uploadedAt: "2024-09-01",
        uploadedBy: "David Miller",
        notes: "Annual PCI DSS compliance check",
        fileSize: "1.8 MB",
      },
    ],
    lastUpdated: "2024-09-01",
  },
  {
    id: "syn-0008",
    name: "Disaster Recovery Plan",
    type: "document",
    status: "pending",
    versions: [
      {
        id: "v-0009",
        version: "v1",
        uploadedAt: "2024-10-15",
        uploadedBy: "Lisa Anderson",
        notes: "Updated DR plan draft",
        fileSize: "3.2 MB",
      },
    ],
    lastUpdated: "2024-10-15",
  },
  {
    id: "syn-0009",
    name: "Information Security Policy",
    type: "document",
    status: "valid",
    expiryDate: "2025-12-31",
    versions: [
      {
        id: "v-0010",
        version: "v2",
        uploadedAt: "2024-01-20",
        uploadedBy: "Robert Taylor",
        notes: "Annual policy review",
        fileSize: "1.5 MB",
      },
    ],
    lastUpdated: "2024-01-20",
  },
  {
    id: "syn-0010",
    name: "Vendor Risk Assessment",
    type: "report",
    status: "valid",
    expiryDate: "2025-05-15",
    versions: [
      {
        id: "v-0011",
        version: "v1",
        uploadedAt: "2024-05-15",
        uploadedBy: "Jennifer Wilson",
        notes: "Q2 Vendor Assessment",
        fileSize: "5.5 MB",
      },
    ],
    lastUpdated: "2024-05-15",
  },
  {
    id: "syn-0011",
    name: "Incident Response Plan",
    type: "document",
    status: "valid",
    expiryDate: "2025-11-30",
    versions: [
      {
        id: "v-0012",
        version: "v1",
        uploadedAt: "2024-11-15",
        uploadedBy: "James Moore",
        notes: "Updated contact lists and procedures",
        fileSize: "2.1 MB",
      },
    ],
    lastUpdated: "2024-11-15",
  },
  {
    id: "syn-0012",
    name: "HIPAA Compliance Report",
    type: "report",
    status: "expired",
    expiryDate: "2023-12-31",
    versions: [
      {
        id: "v-0013",
        version: "v1",
        uploadedAt: "2023-01-15",
        uploadedBy: "Patricia Jackson",
        notes: "2023 HIPAA audit",
        fileSize: "4.0 MB",
      },
    ],
    lastUpdated: "2023-01-15",
  },
  {
    id: "syn-0013",
    name: "CCPA Compliance Statement",
    type: "document",
    status: "valid",
    expiryDate: "2025-12-31",
    versions: [
      {
        id: "v-0014",
        version: "v1",
        uploadedAt: "2024-02-10",
        uploadedBy: "Michael White",
        notes: "CCPA annual statement",
        fileSize: "1.1 MB",
      },
    ],
    lastUpdated: "2024-02-10",
  },
  {
    id: "syn-0014",
    name: "Cloud Security Architecture",
    type: "document",
    status: "valid",
    expiryDate: "2026-06-30",
    versions: [
      {
        id: "v-0015",
        version: "v3",
        uploadedAt: "2024-07-01",
        uploadedBy: "Elizabeth Harris",
        notes: "Architecture update for new region",
        fileSize: "8.5 MB",
      },
    ],
    lastUpdated: "2024-07-01",
  },
  {
    id: "syn-0015",
    name: "Employee Security Training Log",
    type: "report",
    status: "pending",
    versions: [
      {
        id: "v-0016",
        version: "v1",
        uploadedAt: "2024-12-01",
        uploadedBy: "Thomas Martin",
        notes: "Q4 Training completion report",
        fileSize: "0.5 MB",
      },
    ],
    lastUpdated: "2024-12-01",
  },
  {
    id: "syn-0016",
    name: "Vulnerability Scan Report",
    type: "report",
    status: "valid",
    expiryDate: "2025-01-31",
    versions: [
      {
        id: "v-0017",
        version: "v1",
        uploadedAt: "2024-12-15",
        uploadedBy: "Daniel Thompson",
        notes: "Monthly vulnerability scan",
        fileSize: "6.2 MB",
      },
    ],
    lastUpdated: "2024-12-15",
  },
  {
    id: "syn-0017",
    name: "Access Control Policy",
    type: "document",
    status: "valid",
    expiryDate: "2025-10-15",
    versions: [
      {
        id: "v-0018",
        version: "v2",
        uploadedAt: "2024-10-15",
        uploadedBy: "Jessica Garcia",
        notes: "Updated RBAC definitions",
        fileSize: "1.7 MB",
      },
    ],
    lastUpdated: "2024-10-15",
  },
  {
    id: "syn-0018",
    name: "Data Retention Policy",
    type: "document",
    status: "expired",
    expiryDate: "2023-11-30",
    versions: [
      {
        id: "v-0019",
        version: "v1",
        uploadedAt: "2022-11-30",
        uploadedBy: "William Martinez",
        notes: "Standard retention policy",
        fileSize: "0.9 MB",
      },
    ],
    lastUpdated: "2022-11-30",
  },
  {
    id: "syn-0019",
    name: "Network Diagram",
    type: "document",
    status: "valid",
    expiryDate: "2026-01-15",
    versions: [
      {
        id: "v-0020",
        version: "v4",
        uploadedAt: "2025-01-15",
        uploadedBy: "Richard Robinson",
        notes: "Q1 2025 Network topology",
        fileSize: "12.4 MB",
      },
    ],
    lastUpdated: "2025-01-15",
  },
  {
    id: "syn-0020",
    name: "Cyber Insurance Policy",
    type: "certificate",
    status: "valid",
    expiryDate: "2025-12-31",
    versions: [
      {
        id: "v-0021",
        version: "v1",
        uploadedAt: "2025-01-01",
        uploadedBy: "Karen Clark",
        notes: "2025 Policy Renewal",
        fileSize: "3.1 MB",
      },
    ],
    lastUpdated: "2025-01-01",
  },
]