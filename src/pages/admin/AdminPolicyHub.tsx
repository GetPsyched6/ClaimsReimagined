import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Search, FileText, BookOpen, ChevronRight, ExternalLink } from 'lucide-react'

interface PolicyDoc {
  id: string
  title: string
  filename: string
  description: string
  sections: string[]
  lastUpdated: string
  version: string
}

const policyDocs: PolicyDoc[] = [
  {
    id: 'liability',
    title: 'Courier Liability and Declared Value',
    filename: 'courier-liability-and-declared-value.md',
    description: 'Coverage limits, declared value options, and payout calculations',
    sections: ['Standard Limits', 'Declared Value', 'Claim Requirements', 'Payout Calculations', 'Appeals'],
    lastUpdated: 'December 2025',
    version: '3.2'
  },
  {
    id: 'third-party',
    title: 'Third-Party Billing and Coverage',
    filename: 'third-party-billing-and-coverage.md',
    description: 'Third-party billing eligibility and coverage responsibilities',
    sections: ['Eligibility', 'Coverage Responsibility', 'Account Types', 'Coverage Limits', 'Disputes'],
    lastUpdated: 'December 2025',
    version: '2.8'
  },
  {
    id: 'packaging',
    title: 'Packaging Standards and Denial Reasons',
    filename: 'packaging-standards-and-denial-reasons.md',
    description: 'Minimum packaging requirements and claim denial criteria',
    sections: ['Minimum Standards', 'Denial Criteria', 'Item-Specific', 'Inspection', 'Education', 'Appeals'],
    lastUpdated: 'December 2025',
    version: '4.1'
  },
  {
    id: 'porch-piracy',
    title: 'Porch Piracy and Non-Receipt Guidelines',
    filename: 'porch-piracy-and-non-receipt-guidelines.md',
    description: 'Investigation and adjudication of non-receipt claims',
    sections: ['Definitions', 'Investigation', 'Proof Requirements', 'Risk Assessment', 'Denial Criteria', 'Prevention', 'Police Report'],
    lastUpdated: 'December 2025',
    version: '2.5'
  },
  {
    id: 'customs',
    title: 'International Customs Holds and Delays',
    filename: 'international-customs-holds-and-delays.md',
    description: 'Procedures for customs-related delays and coverage implications',
    sections: ['Delay Types', 'Coverage', 'Documentation', 'Claim Eligibility', 'Seizure', 'Processing', 'Broker'],
    lastUpdated: 'December 2025',
    version: '3.0'
  }
]

export function AdminPolicyHub() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDoc, setSelectedDoc] = useState<PolicyDoc | null>(null)
  const [docContent, setDocContent] = useState<string>('')
  const [loading, setLoading] = useState(false)

  // Handle URL params for deep linking
  useEffect(() => {
    const docId = searchParams.get('doc')
    const section = searchParams.get('section')
    
    if (docId) {
      const doc = policyDocs.find(d => d.id === docId)
      if (doc) {
        setSelectedDoc(doc)
        loadDocument(doc.filename, section || undefined)
      }
    }
  }, [searchParams])

  const loadDocument = async (filename: string, scrollToSection?: string) => {
    setLoading(true)
    try {
      const response = await fetch(`/mock-docs/policies/${filename}`)
      const text = await response.text()
      setDocContent(text)
      
      // Scroll to section after content loads
      if (scrollToSection) {
        setTimeout(() => {
          const element = document.getElementById(scrollToSection)
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }
        }, 100)
      }
    } catch (error) {
      setDocContent('# Error Loading Document\n\nUnable to load the requested policy document.')
    }
    setLoading(false)
  }

  const handleDocSelect = (doc: PolicyDoc) => {
    setSelectedDoc(doc)
    setSearchParams({ doc: doc.id })
    loadDocument(doc.filename)
  }

  const filteredDocs = policyDocs.filter(doc =>
    doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.sections.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  // Simple markdown renderer
  const renderMarkdown = (content: string) => {
    const lines = content.split('\n')
    const elements: React.ReactElement[] = []
    let inTable = false
    let tableRows: string[] = []
    let inList = false
    let listItems: string[] = []

    const flushList = () => {
      if (listItems.length > 0) {
        elements.push(
          <ul key={`list-${elements.length}`} className="list-disc list-inside space-y-1 mb-4 text-surface-700 dark:text-surface-300">
            {listItems.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        )
        listItems = []
        inList = false
      }
    }

    const flushTable = () => {
      if (tableRows.length > 0) {
        const headers = tableRows[0].split('|').filter(Boolean).map(s => s.trim())
        const dataRows = tableRows.slice(2) // Skip header and separator
        
        elements.push(
          <div key={`table-${elements.length}`} className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-surface-200 dark:border-surface-700">
                  {headers.map((h, i) => (
                    <th key={i} className="px-3 py-2 text-left font-medium text-surface-900 dark:text-white">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-100 dark:divide-surface-800">
                {dataRows.map((row, i) => {
                  const cells = row.split('|').filter(Boolean).map(s => s.trim())
                  return (
                    <tr key={i}>
                      {cells.map((cell, j) => (
                        <td key={j} className="px-3 py-2 text-surface-700 dark:text-surface-300">{cell}</td>
                      ))}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )
        tableRows = []
        inTable = false
      }
    }

    lines.forEach((line, index) => {
      // Table detection
      if (line.startsWith('|')) {
        flushList()
        inTable = true
        tableRows.push(line)
        return
      } else if (inTable) {
        flushTable()
      }

      // List items
      if (line.startsWith('- ') || line.startsWith('* ')) {
        inList = true
        listItems.push(line.substring(2))
        return
      } else if (line.match(/^\d+\. /)) {
        flushList()
        elements.push(
          <p key={index} className="mb-1 text-surface-700 dark:text-surface-300">{line}</p>
        )
        return
      } else if (inList && line.trim() === '') {
        flushList()
        return
      } else if (inList) {
        flushList()
      }

      // Headers with IDs
      const h1Match = line.match(/^# (.+)/)
      const h2Match = line.match(/^## (.+?)(?:\s*\{#(.+)\})?$/)
      const h3Match = line.match(/^### (.+?)(?:\s*\{#(.+)\})?$/)
      
      if (h1Match) {
        elements.push(
          <h1 key={index} className="text-2xl font-bold text-surface-900 dark:text-white mb-4 mt-6 first:mt-0">
            {h1Match[1]}
          </h1>
        )
      } else if (h2Match) {
        const id = h2Match[2] || h2Match[1].toLowerCase().replace(/\s+/g, '-')
        elements.push(
          <h2 key={index} id={id} className="text-xl font-semibold text-surface-900 dark:text-white mb-3 mt-6 pt-4 border-t border-surface-200 dark:border-surface-700 first:border-0 first:pt-0 scroll-mt-20">
            {h2Match[1]}
          </h2>
        )
      } else if (h3Match) {
        const id = h3Match[2] || h3Match[1].toLowerCase().replace(/\s+/g, '-')
        elements.push(
          <h3 key={index} id={id} className="text-lg font-medium text-surface-900 dark:text-white mb-2 mt-4 scroll-mt-20">
            {h3Match[1]}
          </h3>
        )
      } else if (line.startsWith('---')) {
        elements.push(<hr key={index} className="my-6 border-surface-200 dark:border-surface-700" />)
      } else if (line.startsWith('*') && line.endsWith('*') && !line.startsWith('**')) {
        elements.push(
          <p key={index} className="text-sm text-surface-500 italic mb-2">{line.replace(/\*/g, '')}</p>
        )
      } else if (line.startsWith('**') && line.includes('**:')) {
        const [bold, rest] = line.split('**:')
        elements.push(
          <p key={index} className="mb-2 text-surface-700 dark:text-surface-300">
            <strong className="text-surface-900 dark:text-white">{bold.replace(/\*\*/g, '')}:</strong>
            {rest}
          </p>
        )
      } else if (line.trim()) {
        elements.push(
          <p key={index} className="mb-3 text-surface-700 dark:text-surface-300 leading-relaxed">{line}</p>
        )
      }
    })

    flushList()
    flushTable()

    return elements
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Policy Hub</h1>
        <p className="mt-1 text-surface-500">Reference courier policies, coverage guidelines, and claim procedures</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Document List */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
            <Input
              type="search"
              placeholder="Search policies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          <div className="space-y-2">
            {filteredDocs.map((doc) => (
              <button
                key={doc.id}
                onClick={() => handleDocSelect(doc)}
                className={cn(
                  "w-full text-left p-4 rounded-lg border transition-all",
                  selectedDoc?.id === doc.id
                    ? "border-primary-500 bg-primary-500/5"
                    : "border-surface-200 dark:border-surface-700 hover:border-surface-300 dark:hover:border-surface-600"
                )}
              >
                <div className="flex items-start gap-3">
                  <div className={cn(
                    "rounded-lg p-2",
                    selectedDoc?.id === doc.id
                      ? "bg-primary-500/20 text-primary-500"
                      : "bg-surface-100 dark:bg-surface-800 text-surface-500"
                  )}>
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-surface-900 dark:text-white text-sm">
                      {doc.title}
                    </p>
                    <p className="text-xs text-surface-500 mt-1 line-clamp-2">
                      {doc.description}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="secondary" className="text-xs">v{doc.version}</Badge>
                      <span className="text-xs text-surface-400">{doc.lastUpdated}</span>
                    </div>
                  </div>
                  <ChevronRight className={cn(
                    "h-4 w-4 text-surface-400 transition-transform",
                    selectedDoc?.id === doc.id && "rotate-90"
                  )} />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Document Viewer */}
        <div className="lg:col-span-2">
          {selectedDoc ? (
            <Card className="h-full">
              <CardHeader className="border-b border-surface-200 dark:border-surface-700">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{selectedDoc.title}</CardTitle>
                    <p className="text-sm text-surface-500 mt-1">Version {selectedDoc.version}</p>
                  </div>
                  <Button variant="outline" size="sm" className="gap-2">
                    <ExternalLink className="h-4 w-4" />
                    Open Full
                  </Button>
                </div>
                
                {/* Quick Section Links */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {selectedDoc.sections.map((section) => (
                    <Button
                      key={section}
                      variant="ghost"
                      size="sm"
                      className="text-xs"
                      onClick={() => {
                        const id = section.toLowerCase().replace(/\s+/g, '-')
                        const element = document.getElementById(id)
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
                        }
                      }}
                    >
                      {section}
                    </Button>
                  ))}
                </div>
              </CardHeader>
              <CardContent className="p-6 max-h-[calc(100vh-300px)] overflow-y-auto scrollbar-thin">
                {loading ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500" />
                  </div>
                ) : (
                  <div className="prose-sm">
                    {renderMarkdown(docContent)}
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card className="h-full flex items-center justify-center min-h-[400px]">
              <div className="text-center text-surface-500">
                <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="font-medium">Select a policy document</p>
                <p className="text-sm mt-1">Choose from the list to view policy details</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

