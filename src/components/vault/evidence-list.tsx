"use client"

import { useState, useCallback, useMemo } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Eye } from "lucide-react"
import { mockEvidence } from "@/data/evidence"
import { type VaultFilters, docTypes, statuses, expiryOptions, buildQueryString } from "@/lib/filters"
import { filterEvidence, formatDate, isExpiringSoon } from "@/lib/helpers"
import { Table } from "@/components/common/table"
import { StatusChip } from "@/components/common/status-chip"

interface EvidenceListProps {
  initialFilters: VaultFilters
}

export function EvidenceList({ initialFilters }: EvidenceListProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set())
  const [filters, setFilters] = useState<VaultFilters>(initialFilters)

  const filteredEvidence = useMemo(() => {
    return filterEvidence(mockEvidence, filters)
  }, [filters])

  const handleFilterChange = useCallback(
    (newFilters: VaultFilters) => {
      setFilters(newFilters)
      const queryString = buildQueryString(newFilters)
      router.push(`/vault${queryString ? "?" + queryString : ""}`)
    },
    [router],
  )

  const handleSelectRow = (id: string) => {
    setSelectedRows((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const handleSelectAll = (ids: string[]) => {
    setSelectedRows(new Set(ids))
  }

  const columns = [
    { key: "name", label: "Doc Name", width: "18%" },
    { key: "type", label: "Doc Type", width: "14%" },
    { key: "status", label: "Status", width: "12%" },
    { key: "expiryDate", label: "Expiry", width: "14%" },
    { key: "versionCount", label: "Versions", width: "10%" },
    { key: "lastUpdated", label: "Last Updated", width: "14%" },
    { key: "actions", label: "Actions", width: "18%" },
  ]

  const tableData = filteredEvidence.map((item) => ({
    id: item.id,
    name: item.name,
    type: item.type,
    status: item.status,
    expiryDate: item.expiryDate,
    versionCount: item.versions.length,
    lastUpdated: item.lastUpdated,
  }))

  const renderCell = (key: string, value: any, row: any) => {
    switch (key) {
      case "status":
        return <StatusChip status={value} />
      case "expiryDate":
        return value ? (
          <span className={isExpiringSoon(value) ? "text-yellow-600 dark:text-yellow-400 font-medium" : ""}>
            {formatDate(value)}
          </span>
        ) : (
          <span className="text-muted-foreground">—</span>
        )
      case "lastUpdated":
        return formatDate(value)
      case "actions":
        return (
          <Link
            href={`/vault/${row.id}`}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition text-sm font-medium"
          >
            <Eye size={16} />
            View
          </Link>
        )
      default:
        return value
    }
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
        <div>
          <label className="block text-sm font-medium mb-2">Doc Type</label>
          <select
            value={filters.type || ""}
            onChange={(e) => handleFilterChange({ ...filters, type: e.target.value || undefined })}
            className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm"
          >
            <option value="">All Types</option>
            {docTypes.map((type) => (
              <option key={type} value={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Status</label>
          <select
            value={filters.status || ""}
            onChange={(e) => handleFilterChange({ ...filters, status: e.target.value || undefined })}
            className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm"
          >
            <option value="">All Statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Expiry</label>
          <select
            value={filters.expiry || "all"}
            onChange={(e) =>
              handleFilterChange({ ...filters, expiry: e.target.value === "all" ? undefined : e.target.value })
            }
            className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm"
          >
            {expiryOptions.map((option) => (
              <option key={option} value={option}>
                {option === "expired" ? "Expired" : option === "expiring" ? "Expiring Soon" : "All"}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-2">Search</label>
          <input
            type="text"
            placeholder="Search by name..."
            value={filters.search || ""}
            onChange={(e) => handleFilterChange({ ...filters, search: e.target.value || undefined })}
            className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm"
          />
        </div>
      </div>

      {/* Bulk actions */}
      {selectedRows.size > 0 && (
        <div className="flex items-center justify-between p-4 bg-muted/50 rounded-md border border-border">
          <span className="text-sm font-medium">
            Selected {selectedRows.size} item{selectedRows.size !== 1 ? "s" : ""}
          </span>
          <button className="px-4 py-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition text-sm font-medium">
            Add to Pack
          </button>
        </div>
      )}

      {/* Table */}
      <Table
        columns={columns}
        data={tableData}
        renderCell={renderCell}
        selectable
        selectedRows={selectedRows}
        onSelectRow={handleSelectRow}
        onSelectAll={handleSelectAll}
      />
    </div>
  )
}
