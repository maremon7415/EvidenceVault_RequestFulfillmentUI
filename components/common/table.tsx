"use client"

import type { ReactNode } from "react"
import { useRef, useEffect } from "react"
import { Inbox } from "lucide-react"

interface TableColumn {
  key: string
  label: string
  width?: string
}

interface TableProps {
  columns: TableColumn[]
  data: Array<Record<string, any>>
  renderCell: (key: string, value: any, row: any) => ReactNode
  selectable?: boolean
  selectedRows?: Set<string>
  onSelectRow?: (id: string) => void
  onSelectAll?: (ids: string[]) => void
}

export function Table({
  columns,
  data,
  renderCell,
  selectable = false,
  selectedRows = new Set(),
  onSelectRow,
  onSelectAll,
}: TableProps) {
  const headerCheckboxRef = useRef<HTMLInputElement>(null)
  const allRowIds = data.map((row) => row.id)
  const allSelected = allRowIds.length > 0 && allRowIds.every((id) => selectedRows.has(id))
  const someSelected = allRowIds.some((id) => selectedRows.has(id))

  useEffect(() => {
    if (headerCheckboxRef.current) {
      headerCheckboxRef.current.indeterminate = someSelected && !allSelected
    }
  }, [someSelected, allSelected])

  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center border-t border-border/50">
        <div className="bg-muted/50 p-4 rounded-full mb-3">
          <Inbox className="h-8 w-8 text-muted-foreground/50" />
        </div>
        <p className="text-sm font-medium text-foreground">No records found</p>
        <p className="text-xs text-muted-foreground mt-1">
          Try adjusting your filters or search query.
        </p>
      </div>
    )
  }

  return (
    <div className="w-full overflow-auto">
      <table className="w-full caption-bottom text-sm">
        <thead className="[&_tr]:border-b">
          <tr className="border-b border-border transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
            {selectable && (
              <th className="h-10 px-4 text-left align-middle font-medium text-muted-foreground w-[50px]">
                <input
                  ref={headerCheckboxRef}
                  type="checkbox"
                  checked={allSelected}
                  onChange={(e) => {
                    if (e.target.checked) {
                      onSelectAll?.(allRowIds)
                    } else {
                      onSelectAll?.([])
                    }
                  }}
                  className="h-4 w-4 rounded border-border text-primary shadow focus:ring-primary accent-primary cursor-pointer transition-all"
                />
              </th>
            )}
            {columns.map((col) => (
              <th
                key={col.key}
                style={{ width: col.width }}
                className="h-10 px-4 text-left align-middle text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="[&_tr:last-child]:border-0">
          {data.map((row) => {
            const isSelected = selectedRows.has(row.id)
            return (
              <tr
                key={row.id}
                className={`
                  border-b border-border transition-colors hover:bg-muted/40 
                  ${isSelected ? "bg-primary/5 hover:bg-primary/10" : ""}
                `}
                data-state={isSelected ? "selected" : undefined}
              >
                {selectable && (
                  <td className="p-4 align-middle">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onSelectRow?.(row.id)}
                      className="h-4 w-4 rounded border-border text-primary shadow focus:ring-primary accent-primary cursor-pointer transition-all"
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td
                    key={`${row.id}-${col.key}`}
                    style={{ width: col.width }}
                    className="p-4 align-middle text-foreground"
                  >
                    {renderCell(col.key, row[col.key], row)}
                  </td>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}