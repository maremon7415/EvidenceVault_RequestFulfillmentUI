"use client"

import { useState, useCallback, useMemo } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import {
  Eye,
  Search,
  Filter,
  Calendar,
  FileText,
  Layers,
  CheckCircle2
} from "lucide-react"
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
    { key: "name", label: "Doc Name", width: "20%" },
    { key: "type", label: "Doc Type", width: "12%" },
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
      case "name":
        return <span className="font-medium text-foreground">{value}</span>
      case "status":
        return <StatusChip status={value} />
      case "expiryDate":
        if (!value) return <span className="text-muted-foreground/50 text-sm">—</span>
        const isUrgent = isExpiringSoon(value)
        return (
          <div className={`flex items-center gap-1.5 ${isUrgent ? "text-amber-600 dark:text-amber-500 font-medium" : "text-muted-foreground"}`}>
            {isUrgent && <div className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />}
            {formatDate(value)}
          </div>
        )
      case "lastUpdated":
        return <span className="text-muted-foreground">{formatDate(value)}</span>
      case "actions":
        return (
          <Link
            href={`/vault/${row.id}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-transparent hover:border-border transition-all duration-200 text-xs font-medium group"
          >
            <Eye size={14} className="group-hover:scale-110 transition-transform" />
            View Details
          </Link>
        )
      default:
        return <span className="text-muted-foreground">{value}</span>
    }
  }

  return (
    <div className="space-y-6 pb-20"> {/* Added pb-20 for safe area if bulk actions appear */}

      {/* Filters Card */}
      <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <Filter className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Filter Documents</h3>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {/* Search - Takes up more space */}
          <div className="lg:col-span-4 relative group">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1.5 block">
              Search
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <input
                type="text"
                placeholder="Search by name..."
                value={filters.search || ""}
                onChange={(e) => handleFilterChange({ ...filters, search: e.target.value || undefined })}
                className="w-full h-10 pl-9 pr-3 rounded-md border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-transparent transition-all shadow-sm"
              />
            </div>
          </div>

          {/* Doc Type */}
          <div className="lg:col-span-2 group">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1.5 block flex items-center gap-1">
              <FileText className="h-3 w-3" /> Type
            </label>
            <select
              value={filters.type || ""}
              onChange={(e) => handleFilterChange({ ...filters, type: e.target.value || undefined })}
              className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-transparent transition-all shadow-sm appearance-none cursor-pointer"
            >
              <option value="">All Types</option>
              {docTypes.map((type) => (
                <option key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Status */}
          <div className="lg:col-span-3 group">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1.5 block flex items-center gap-1">
              <CheckCircle2 className="h-3 w-3" /> Status
            </label>
            <select
              value={filters.status || ""}
              onChange={(e) => handleFilterChange({ ...filters, status: e.target.value || undefined })}
              className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-transparent transition-all shadow-sm cursor-pointer"
            >
              <option value="">All Statuses</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Expiry */}
          <div className="lg:col-span-3 group">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1.5 block flex items-center gap-1">
              <Calendar className="h-3 w-3" /> Expiry
            </label>
            <select
              value={filters.expiry || "all"}
              onChange={(e) =>
                handleFilterChange({ ...filters, expiry: e.target.value === "all" ? undefined : e.target.value })
              }
              className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-transparent transition-all shadow-sm cursor-pointer"
            >
              {expiryOptions.map((option) => (
                <option key={option} value={option}>
                  {option === "expired" ? "Expired" : option === "expiring" ? "Expiring Soon" : "All Dates"}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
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

      {/* Floating Bulk Actions Bar */}
      {selectedRows.size > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-2xl animate-in slide-in-from-bottom-5 fade-in duration-300">
          <div className="flex items-center justify-between p-2 pl-4 pr-2 bg-foreground/90 backdrop-blur-md rounded-full shadow-2xl border border-border/10 text-background">
            <div className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-background/20 text-xs font-bold">
                {selectedRows.size}
              </span>
              <span className="text-sm font-medium">Selected</span>
              <div className="h-4 w-[1px] bg-background/20 mx-1" />
              <button
                onClick={() => setSelectedRows(new Set())}
                className="text-xs text-background/70 hover:text-background hover:underline transition-colors"
              >
                Clear selection
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button className="px-5 py-2 rounded-full bg-background text-foreground hover:bg-background/90 transition-all text-sm font-semibold shadow-sm flex items-center gap-2">
                <Layers size={14} />
                Add to Pack
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}