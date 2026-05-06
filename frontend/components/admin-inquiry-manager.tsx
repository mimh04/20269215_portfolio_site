'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { CheckCircle, XCircle, Clock, MessageCircle, Send, ArrowLeft, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { getInquiries, saveInquiry, deleteInquiry, generateId } from '@/lib/storage'
import type { CommissionInquiry, ChatMessage } from '@/lib/types'

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  approved: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
}

const statusIcons = {
  pending: Clock,
  approved: CheckCircle,
  rejected: XCircle,
}

export function AdminInquiryManager() {
  const [inquiries, setInquiries] = useState<CommissionInquiry[]>([])
  const [selectedInquiry, setSelectedInquiry] = useState<CommissionInquiry | null>(null)
  const [chatMessage, setChatMessage] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    loadInquiries()
    
    const handleUpdate = () => loadInquiries()
    window.addEventListener('inquiry-update', handleUpdate)
    return () => window.removeEventListener('inquiry-update', handleUpdate)
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [selectedInquiry?.id, selectedInquiry?.chatMessages?.length])

  const loadInquiries = () => {
    const all = getInquiries()
    setInquiries(all.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    ))
  }

  const updateStatus = (id: string, status: CommissionInquiry['status']) => {
    const inquiry = inquiries.find((i) => i.id === id)
    if (!inquiry) return

    const updated = { ...inquiry, status }
    saveInquiry(updated)
    toast.success(`Status updated to ${status}`)
    loadInquiries()
    if (selectedInquiry?.id === id) {
      setSelectedInquiry(updated)
    }
  }

  const handleDeleteInquiry = (id: string) => {
    if (confirm('Are you sure you want to delete this inquiry?')) {
      deleteInquiry(id)
      toast.success('Inquiry deleted')
      loadInquiries()
      if (selectedInquiry?.id === id) {
        setSelectedInquiry(null)
      }
    }
  }

  const sendChatMessage = () => {
    if (!selectedInquiry || !chatMessage.trim()) return

    const newMessage: ChatMessage = {
      id: generateId(),
      sender: 'admin',
      message: chatMessage.trim(),
      timestamp: new Date().toISOString(),
    }

    const updated = {
      ...selectedInquiry,
      chatMessages: [...selectedInquiry.chatMessages, newMessage],
    }

    saveInquiry(updated)
    setSelectedInquiry(updated)
    setInquiries((prev) =>
      prev.map((inquiry) => (inquiry.id === updated.id ? updated : inquiry))
    )
    setChatMessage('')
  }

  if (selectedInquiry) {
    const StatusIcon = statusIcons[selectedInquiry.status]

    return (
      <div className="space-y-6">
        <button
          onClick={() => setSelectedInquiry(null)}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Inquiries
        </button>

        <div className="rounded-xl border border-border bg-card p-6">
          {/* Header */}
          <div className="mb-6 flex items-start justify-between">
            <div>
              <h3 className="text-xl font-semibold text-card-foreground">{selectedInquiry.name}</h3>
              <p className="text-sm text-muted-foreground">{selectedInquiry.email}</p>
            </div>
            <div className={`flex items-center gap-1 rounded-full px-3 py-1 text-sm font-medium ${statusColors[selectedInquiry.status]}`}>
              <StatusIcon className="h-4 w-4" />
              {selectedInquiry.status.charAt(0).toUpperCase() + selectedInquiry.status.slice(1)}
            </div>
          </div>

          {/* Details */}
          <div className="mb-6 grid gap-4 rounded-lg bg-muted/30 p-4 md:grid-cols-2">
            <div>
              <p className="text-xs text-muted-foreground">Project Type</p>
              <p className="font-medium text-card-foreground">{selectedInquiry.projectType}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Budget</p>
              <p className="font-medium text-card-foreground">{selectedInquiry.budget}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Deadline</p>
              <p className="font-medium text-card-foreground">{selectedInquiry.deadline}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Submitted</p>
              <p className="font-medium text-card-foreground">
                {new Date(selectedInquiry.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <p className="mb-2 text-sm font-medium text-card-foreground">Description</p>
            <p className="text-muted-foreground whitespace-pre-wrap break-words">
              {selectedInquiry.description}
            </p>
          </div>

          {/* Reference Images */}
          {selectedInquiry.referenceImages.length > 0 && (
            <div className="mb-6">
              <p className="mb-2 text-sm font-medium text-card-foreground">Reference Images</p>
              <div className="flex flex-wrap gap-2">
                {selectedInquiry.referenceImages.map((path, i) => (
                  <img
                    key={i}
                    src={`/api/file?pathname=${encodeURIComponent(path)}`}
                    alt={`Reference ${i + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="h-20 w-20 rounded-lg object-cover cursor-pointer hover:opacity-80"
                    onClick={() => window.open(`/api/file?pathname=${encodeURIComponent(path)}`, '_blank')}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Status Actions */}
          <div className="mb-6 flex gap-2">
            <Button
              variant={selectedInquiry.status === 'approved' ? 'default' : 'outline'}
              size="sm"
              onClick={() => updateStatus(selectedInquiry.id, 'approved')}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              <CheckCircle className="mr-1 h-4 w-4" />
              Approve
            </Button>
            <Button
              variant={selectedInquiry.status === 'rejected' ? 'default' : 'outline'}
              size="sm"
              onClick={() => updateStatus(selectedInquiry.id, 'rejected')}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              <XCircle className="mr-1 h-4 w-4" />
              Reject
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => updateStatus(selectedInquiry.id, 'pending')}
            >
              <Clock className="mr-1 h-4 w-4" />
              Pending
            </Button>
          </div>

          {/* Chat Section */}
          <div className="border-t border-border pt-6">
            <h4 className="mb-4 flex items-center gap-2 font-medium text-card-foreground">
              <MessageCircle className="h-4 w-4" />
              Chat with Client
            </h4>
            
            <div className="mb-4 max-h-64 overflow-y-auto rounded-lg bg-muted/30 p-4">
              {selectedInquiry.chatMessages.length === 0 ? (
                <p className="text-center text-sm text-muted-foreground">
                  No messages yet. Start the conversation!
                </p>
              ) : (
                <div className="space-y-3">
                  {selectedInquiry.chatMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                          msg.sender === 'admin'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-card text-card-foreground'
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap break-words">{msg.message}</p>
                        <p className="mt-1 text-xs opacity-70">
                          {new Date(msg.timestamp).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <Input
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                placeholder="Type a message..."
                onKeyDown={(e) => e.key === 'Enter' && sendChatMessage()}
              />
              <Button onClick={sendChatMessage} disabled={!chatMessage.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-card-foreground">Commission Inquiries</h2>

      {inquiries.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-8 text-center">
          <p className="text-muted-foreground">No inquiries yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {inquiries.map((inquiry) => {
            const StatusIcon = statusIcons[inquiry.status]
            return (
              <div
                key={inquiry.id}
                className="flex items-center justify-between rounded-xl border border-border bg-card p-4 transition-colors hover:bg-muted/30"
              >
                <div
                  className="flex-1 cursor-pointer"
                  onClick={() => setSelectedInquiry(inquiry)}
                >
                  <div className="flex items-center gap-3">
                    <h4 className="font-medium text-card-foreground">{inquiry.name}</h4>
                    <span className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[inquiry.status]}`}>
                      <StatusIcon className="h-3 w-3" />
                      {inquiry.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{inquiry.projectType}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(inquiry.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {inquiry.chatMessages.length > 0 && (
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MessageCircle className="h-3 w-3" />
                      {inquiry.chatMessages.length}
                    </span>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:text-destructive"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDeleteInquiry(inquiry.id)
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
