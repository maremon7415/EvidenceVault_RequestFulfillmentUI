export interface VaultFilters {
  type?: string
  status?: string
  expiry?: string
  search?: string
}

export const docTypes = ["certificate", "report", "document"]
export const statuses = ["valid", "expired", "pending"]
export const expiryOptions = ["expired", "expiring", "all"]

export function parseQueryParams(searchParams: Record<string, string | string[] | undefined>): VaultFilters {
  return {
    type: typeof searchParams.type === "string" ? searchParams.type : undefined,
    status: typeof searchParams.status === "string" ? searchParams.status : undefined,
    expiry: typeof searchParams.expiry === "string" ? searchParams.expiry : undefined,
    search: typeof searchParams.search === "string" ? searchParams.search : undefined,
  }
}

export function buildQueryString(filters: VaultFilters): string {
  const params = new URLSearchParams()
  if (filters.type) params.append("type", filters.type)
  if (filters.status) params.append("status", filters.status)
  if (filters.expiry) params.append("expiry", filters.expiry)
  if (filters.search) params.append("search", filters.search)
  return params.toString()
}
