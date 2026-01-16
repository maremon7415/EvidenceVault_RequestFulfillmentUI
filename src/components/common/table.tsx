"use client"

import type { ReactNode } from "react"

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
  const allRowIds = data.map((row) => row.id)
  const allSelected = allRowIds.length > 0 && allRowIds.every((id) => selectedRows.has(id))
  const someSelected = allRowIds.some((id) => selectedRows.has(id))

  return (
    <div className="overflow-x-auto border border-border rounded-md">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border bg-muted/50">
            {selectable && (
              <th className="w-12 px-4 py-3">
                <input
                  type="checkbox"
                  checked={allSelected}
                  indeterminate={someSelected && !allSelected}
                  onChange={(e) => {
                    if (e.target.checked) {
                      onSelectAll?.(allRowIds)
                    } else {
                      onSelectAll?.([])
                    }
                  }}
                  className="rounded border-border cursor-pointer"
                />
              </th>
            )}
            {columns.map((col) => (
              <th
                key={col.key}
                style={{ width: col.width }}
                className="px-4 py-3 text-left text-sm font-semibold text-foreground"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.id} className="border-b border-border hover:bg-muted/50 transition">
              {selectable && (
                <td className="w-12 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selectedRows.has(row.id)}
                    onChange={() => onSelectRow?.(row.id)}
                    className="rounded border-border cursor-pointer"
                  />
                </td>
              )}
              {columns.map((col) => (
                <td
                  key={`${row.id}-${col.key}`}
                  style={{ width: col.width }}
                  className="px-4 py-3 text-sm text-card-foreground"
                >
                  {renderCell(col.key, row[col.key], row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
