"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { MessageCircle, Send, User, Shield, Clock } from "lucide-react"

interface Message {
  id: number
  senderId: number
  senderName: string
  senderType: "user" | "professional"
  text: string
  timestamp: Date
}

interface Conversation {
  id: number
  participant1Id: number
  participant1Name: string
  participant2Id: number
  participant2Name: string
  messages: Message[]
  lastMessageAt: Date
}

const mockConversations: Conversation[] = [
  {
    id: 1,
    participant1Id: 101, // Current user
    participant1Name: "You",
    participant2Id: 2, // Dr. Michael Chen
    participant2Name: "Dr. Michael Chen",
    messages: [
      {
        id: 1,
        senderId: 101,
        senderName: "You",
        senderType: "user",
        text: "Hi Dr. Chen, I'd like to follow up on our last session.",
        timestamp: new Date("2024-01-25T10:00:00Z"),
      },
      {
        id: 2,
        senderId: 2,
        senderName: "Dr. Michael Chen",
        senderType: "professional",
        text: "Hello! Of course, how can I assist you today?",
        timestamp: new Date("2024-01-25T10:05:00Z"),
      },
      {
        id: 3,
        senderId: 101,
        senderName: "You",
        senderType: "user",
        text: "I was wondering if you have any availability next week for a quick chat?",
        timestamp: new Date("2024-01-25T10:10:00Z"),
      },
    ],
    lastMessageAt: new Date("2024-01-25T10:10:00Z"),
  },
  {
    id: 2,
    participant1Id: 101,
    participant1Name: "You",
    participant2Id: 1, // Dr. Sarah Johnson
    participant2Name: "Dr. Sarah Johnson",
    messages: [
      {
        id: 1,
        senderId: 1,
        senderName: "Dr. Sarah Johnson",
        senderType: "professional",
        text: "Just checking in after our session yesterday. Hope you're doing well!",
        timestamp: new Date("2024-01-24T15:30:00Z"),
      },
    ],
    lastMessageAt: new Date("2024-01-24T15:30:00Z"),
  },
]

export default function MessagingSystem() {
  const [conversations, setConversations] = useState<Conversation[]>(mockConversations)
  const [selectedConversationId, setSelectedConversationId] = useState<number | null>(
    mockConversations.length > 0 ? mockConversations[0].id : null,
  )
  const [newMessageText, setNewMessageText] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const selectedConversation = conversations.find((conv) => conv.id === selectedConversationId)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [selectedConversation?.messages])

  const handleSendMessage = () => {
    if (!newMessageText.trim() || !selectedConversation) return

    const newMessage: Message = {
      id: selectedConversation.messages.length + 1,
      senderId: selectedConversation.participant1Id, // Assuming current user is participant1
      senderName: selectedConversation.participant1Name,
      senderType: "user",
      text: newMessageText,
      timestamp: new Date(),
    }

    setConversations((prevConversations) =>
      prevConversations.map((conv) =>
        conv.id === selectedConversation.id
          ? {
              ...conv,
              messages: [...conv.messages, newMessage],
              lastMessageAt: newMessage.timestamp,
            }
          : conv,
      ),
    )
    setNewMessageText("")

    // Simulate a professional's response
    setTimeout(() => {
      const professionalResponse: Message = {
        id: selectedConversation.messages.length + 2,
        senderId: selectedConversation.participant2Id,
        senderName: selectedConversation.participant2Name,
        senderType: "professional",
        text: "Thank you for your message. I'll check my schedule and get back to you shortly.",
        timestamp: new Date(),
      }
      setConversations((prevConversations) =>
        prevConversations.map((conv) =>
          conv.id === selectedConversation.id
            ? {
                ...conv,
                messages: [...conv.messages, professionalResponse],
                lastMessageAt: professionalResponse.timestamp,
              }
            : conv,
        ),
      )
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Messages</h1>
          <p className="text-gray-600">Your secure and confidential conversations</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Conversation List */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageCircle className="h-5 w-5 mr-2" />
                Conversations
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="max-h-[600px] overflow-y-auto">
                {conversations
                  .sort((a, b) => b.lastMessageAt.getTime() - a.lastMessageAt.getTime())
                  .map((conv) => (
                    <div
                      key={conv.id}
                      className={`flex items-center p-4 border-b cursor-pointer hover:bg-gray-100 ${
                        selectedConversationId === conv.id ? "bg-purple-50" : ""
                      }`}
                      onClick={() => setSelectedConversationId(conv.id)}
                    >
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-purple-200 flex items-center justify-center text-purple-800 font-bold mr-3">
                        {conv.participant2Name.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{conv.participant2Name}</h3>
                        <p className="text-sm text-gray-600 truncate">
                          {conv.messages[conv.messages.length - 1]?.text || "No messages yet"}
                        </p>
                      </div>
                      <span className="text-xs text-gray-500 ml-2">{conv.lastMessageAt.toLocaleDateString()}</span>
                    </div>
                  ))}
                {conversations.length === 0 && (
                  <div className="p-4 text-center text-gray-600">No conversations yet.</div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Chat Window */}
          <Card className="lg:col-span-2 flex flex-col">
            {selectedConversation ? (
              <>
                <CardHeader className="border-b">
                  <CardTitle className="flex items-center">
                    <Shield className="h-5 w-5 mr-2 text-purple-600" />
                    Chat with {selectedConversation.participant2Name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col p-4 overflow-hidden">
                  <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                    {selectedConversation.messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.senderType === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-xs px-4 py-2 rounded-lg ${
                            message.senderType === "user" ? "bg-purple-600 text-white" : "bg-gray-100 text-gray-900"
                          }`}
                        >
                          <div className="flex items-center mb-1">
                            {message.senderType === "user" ? (
                              <User className="h-3 w-3 mr-1" />
                            ) : (
                              <Shield className="h-3 w-3 mr-1" />
                            )}
                            <span className="text-xs opacity-75">
                              {message.senderType === "user" ? "You" : message.senderName}
                            </span>
                            <span className="text-xs opacity-50 ml-auto">
                              <Clock className="h-3 w-3 inline-block mr-1" />
                              {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                            </span>
                          </div>
                          <p className="text-sm">{message.text}</p>
                        </div>
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>
                  <div className="mt-4 pt-4 border-t">
                    <div className="flex space-x-2">
                      <Textarea
                        value={newMessageText}
                        onChange={(e) => setNewMessageText(e.target.value)}
                        placeholder="Type your message..."
                        rows={1}
                        className="flex-1 resize-none"
                        onKeyPress={(e) => {
                          if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault()
                            handleSendMessage()
                          }
                        }}
                      />
                      <Button onClick={handleSendMessage} size="icon" className="bg-purple-600 hover:bg-purple-700">
                        <Send className="h-5 w-5" />
                        <span className="sr-only">Send message</span>
                      </Button>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Press Enter to send, Shift+Enter for new line.</p>
                  </div>
                </CardContent>
              </>
            ) : (
              <CardContent className="flex-1 flex items-center justify-center text-center text-gray-600">
                Select a conversation to start chatting.
              </CardContent>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}
