import { Suspense } from "react"
import Link from "next/link"
import { ArrowRight, Shield } from "lucide-react"
import { parseQueryParams } from "@/lib/filters"
import { EvidenceList } from "@/components/vault/evidence-list"

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function VaultPage({ searchParams }: PageProps) {
  const params = await searchParams
  const filters = parseQueryParams(params)

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/10 selection:text-primary">
      {/* Sticky Glass Header */}
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Shield className="h-4 w-4" />
              </div>
              <div className="flex flex-col">
                <nav className="flex items-center space-x-1 text-xs text-muted-foreground mb-0.5">
                  <span>Dashboard</span>
                  <span>/</span>
                  <span className="font-medium text-foreground">Vault</span>
                </nav>
                <h1 className="text-lg font-semibold tracking-tight text-foreground leading-none">
                  Evidence Vault
                </h1>
              </div>
            </div>

            <Link
              href="/requests"
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-md active:scale-95 transition-all duration-200 text-sm font-medium"
            >
              Buyer Requests
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold tracking-tight mb-2">Documents & Assets</h2>
          <p className="text-muted-foreground text-sm max-w-2xl">
            Manage all your secured evidence files, track version history, and monitor expiration dates in one centralized vault.
          </p>
        </div>

        <Suspense fallback={<VaultSkeleton />}>
          <EvidenceList initialFilters={filters} />
        </Suspense>
      </main>
    </div>
  )
}

// Inline Skeleton Component for better UX
function VaultSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Filter Skeleton */}
      <div className="rounded-xl border border-border bg-card p-5 h-[140px] w-full" />

      {/* Table Skeleton */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="h-12 border-b border-border bg-muted/30" />
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-16 border-b border-border/50 flex items-center px-4">
            <div className="h-4 bg-muted rounded w-1/4 mr-4" />
            <div className="h-4 bg-muted rounded w-1/6 mr-4" />
            <div className="h-4 bg-muted rounded w-1/6" />
          </div>
        ))}
      </div>
    </div>
  )
}