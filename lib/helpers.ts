import type { Evidence } from "@/data/evidence"
import type { VaultFilters } from "@/lib/filters"

export function isExpired(expiryDate?: string): boolean {
  if (!expiryDate) return false
  return new Date(expiryDate) < new Date()
}

export function isExpiringSoon(expiryDate?: string): boolean {
  if (!expiryDate) return false
  const today = new Date()
  const expiry = new Date(expiryDate)
  const daysUntilExpiry = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
  return daysUntilExpiry > 0 && daysUntilExpiry <= 30
}

export function getDaysUntilExpiry(expiryDate?: string): number | null {
  if (!expiryDate) return null
  const today = new Date()
  const expiry = new Date(expiryDate)
  return Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
}

export function filterEvidence(evidence: Evidence[], filters: VaultFilters): Evidence[] {
  return evidence.filter((item) => {
    // Type filter
    if (filters.type && item.type !== filters.type) {
      return false
    }

    // Status filter
    if (filters.status && item.status !== filters.status) {
      return false
    }

    // Expiry filter
    if (filters.expiry) {
      if (filters.expiry === "expired" && !isExpired(item.expiryDate)) {
        return false
      }
      if (filters.expiry === "expiring" && !isExpiringSoon(item.expiryDate)) {
        return false
      }
    }

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      if (!item.name.toLowerCase().includes(searchLower)) {
        return false
      }
    }

    return true
  })
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}
