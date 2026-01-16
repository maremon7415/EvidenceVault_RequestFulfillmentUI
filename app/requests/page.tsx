import Link from "next/link"
import { Database, Inbox, ArrowLeft } from "lucide-react"
import { RequestList } from "@/components/requests/request-list"

export default function RequestsPage() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/10 selection:text-primary">
      {/* Sticky Glass Header */}
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                <Inbox className="h-4 w-4" />
              </div>
              <div className="flex flex-col">
                <nav className="flex items-center space-x-1 text-xs text-muted-foreground mb-0.5">
                  <span>Dashboard</span>
                  <span>/</span>
                  <span className="font-medium text-foreground">Requests</span>
                </nav>
                <h1 className="text-lg font-semibold tracking-tight text-foreground leading-none">
                  Buyer Requests
                </h1>
              </div>
            </div>

            <Link
              href="/vault"
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-card text-foreground hover:bg-muted/50 hover:text-primary transition-all duration-200 text-sm font-medium shadow-sm"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1 text-muted-foreground group-hover:text-primary" />
              <span>Back to Vault</span>
              <Database className="h-4 w-4 ml-1 opacity-50 group-hover:opacity-100" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight mb-2">Pending Requirements</h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Review and fulfill document requests from external buyers. Missing evidence can hold up the compliance process.
          </p>
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <RequestList />
        </div>
      </main>
    </div>
  )
}