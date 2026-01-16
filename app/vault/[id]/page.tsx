import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { mockEvidence } from "@/data/evidence"
import { EvidenceDetail } from "@/components/vault/evidence-detail"

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function EvidenceDetailPage({ params }: PageProps) {
  const { id } = await params
  const evidence = mockEvidence.find((e) => e.id === id)

  if (!evidence) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <Link
            href="/vault"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/90 transition"
          >
            <ArrowLeft size={16} />
            Back to Vault
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-8">
        <EvidenceDetail id={id} />
      </main>
    </div>
  )
}
