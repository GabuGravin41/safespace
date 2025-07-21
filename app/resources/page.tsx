"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { BookOpen, User, Calendar, Search, MessageCircle } from "lucide-react"

interface Article {
  id: number
  title: string
  author: string
  authorType: "lawyer" | "therapist" | "counselor" | "survivor"
  category: string
  excerpt: string
  readTime: string
  publishDate: string
  tags: string[]
}

const mockArticles: Article[] = [
  {
    id: 1,
    title: "Understanding Your Legal Rights After Sexual Assault",
    author: "Attorney Sarah Williams",
    authorType: "lawyer",
    category: "Legal",
    excerpt: "A comprehensive guide to understanding your legal options and rights as a survivor of sexual assault.",
    readTime: "8 min read",
    publishDate: "2024-01-15",
    tags: ["Legal Rights", "Court Process", "Victim Advocacy"],
  },
  {
    id: 2,
    title: "Healing Trauma: A Therapist's Guide to Recovery",
    author: "Dr. Michael Chen",
    authorType: "therapist",
    category: "Mental Health",
    excerpt: "Evidence-based approaches to trauma recovery and building resilience after sexual assault.",
    readTime: "12 min read",
    publishDate: "2024-01-10",
    tags: ["Trauma Recovery", "PTSD", "Therapy"],
  },
  {
    id: 3,
    title: "My Journey to Healing: A Survivor's Story",
    author: "Anonymous Survivor",
    authorType: "survivor",
    category: "Personal Stories",
    excerpt: "A personal account of the healing journey and finding strength after trauma.",
    readTime: "6 min read",
    publishDate: "2024-01-08",
    tags: ["Personal Story", "Hope", "Recovery"],
  },
  {
    id: 4,
    title: "Supporting a Loved One: A Guide for Family and Friends",
    author: "Lisa Rodriguez, LCSW",
    authorType: "counselor",
    category: "Support",
    excerpt: "How to provide meaningful support to survivors while taking care of your own mental health.",
    readTime: "10 min read",
    publishDate: "2024-01-05",
    tags: ["Family Support", "Communication", "Boundaries"],
  },
]

export default function ResourcesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedAuthorType, setSelectedAuthorType] = useState("all")

  const filteredArticles = mockArticles.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === "all" || article.category === selectedCategory
    const matchesAuthorType = selectedAuthorType === "all" || article.authorType === selectedAuthorType

    return matchesSearch && matchesCategory && matchesAuthorType
  })

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Resources & Articles</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Educational resources, professional insights, and survivor stories to support your healing journey.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6">
              <MessageCircle className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Live Chat Support</h3>
              <p className="text-gray-600 mb-4">Connect with a trained counselor right now</p>
              <Button
                className="bg-purple-600 hover:bg-purple-700"
                onClick={() => {
                  // This would open the chat widget
                  alert("Chat feature activated! A counselor will be with you shortly.")
                }}
              >
                Start Chat
              </Button>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6">
              <BookOpen className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Submit Your Story</h3>
              <p className="text-gray-600 mb-4">Share your experience to help others</p>
              <Button variant="outline" onClick={() => (window.location.href = "/submit-article")}>
                Submit Article
              </Button>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6">
              <User className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Crisis Resources</h3>
              <p className="text-gray-600 mb-4">Immediate help and emergency contacts</p>
              <Button
                variant="outline"
                className="border-red-600 text-red-600 hover:bg-red-50 bg-transparent"
                onClick={() => (window.location.href = "/contact")}
              >
                Get Help Now
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Search className="h-5 w-5 mr-2" />
              Find Resources
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Search articles</label>
                <Input
                  placeholder="Search by title, content, or tags"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  className="w-full p-2 border border-gray-300 rounded-md"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="all">All Categories</option>
                  <option value="Legal">Legal</option>
                  <option value="Mental Health">Mental Health</option>
                  <option value="Personal Stories">Personal Stories</option>
                  <option value="Support">Support</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Author Type</label>
                <select
                  className="w-full p-2 border border-gray-300 rounded-md"
                  value={selectedAuthorType}
                  onChange={(e) => setSelectedAuthorType(e.target.value)}
                >
                  <option value="all">All Authors</option>
                  <option value="lawyer">Lawyers</option>
                  <option value="therapist">Therapists</option>
                  <option value="counselor">Counselors</option>
                  <option value="survivor">Survivors</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredArticles.map((article) => (
            <Card key={article.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="secondary">{article.category}</Badge>
                  <span className="text-sm text-gray-500">{article.readTime}</span>
                </div>
                <CardTitle className="text-xl hover:text-purple-600 cursor-pointer">{article.title}</CardTitle>
                <div className="flex items-center text-sm text-gray-600">
                  <User className="h-4 w-4 mr-1" />
                  <span className="mr-4">{article.author}</span>
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>{new Date(article.publishDate).toLocaleDateString()}</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">{article.excerpt}</p>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {article.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button
                  className="w-full bg-purple-600 hover:bg-purple-700"
                  onClick={() => (window.location.href = `/articles/${article.id}`)}
                >
                  Read Full Article
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
