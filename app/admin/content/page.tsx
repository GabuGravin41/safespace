"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { FileText, Search, Filter, Eye, Check, X, Edit, Calendar } from "lucide-react"

interface Article {
  id: number
  title: string
  author: string
  authorType: "lawyer" | "therapist" | "counselor" | "survivor" | "volunteer"
  category: string
  status: "published" | "pending" | "rejected" | "draft"
  excerpt: string
  content: string
  submitDate: string
  publishDate?: string
  views: number
  tags: string[]
}

const mockArticles: Article[] = [
  {
    id: 1,
    title: "Understanding Your Legal Rights After Sexual Assault",
    author: "Attorney Sarah Williams",
    authorType: "lawyer",
    category: "Legal",
    status: "published",
    excerpt: "A comprehensive guide to understanding your legal options and rights as a survivor of sexual assault.",
    content: "Full article content here...",
    submitDate: "2024-01-15",
    publishDate: "2024-01-16",
    views: 1250,
    tags: ["Legal Rights", "Court Process", "Victim Advocacy"],
  },
  {
    id: 2,
    title: "My Journey to Healing: Finding Hope After Trauma",
    author: "Anonymous Survivor",
    authorType: "survivor",
    category: "Personal Stories",
    status: "pending",
    excerpt: "A personal account of the healing journey and finding strength after trauma.",
    content: "Full article content here...",
    submitDate: "2024-01-22",
    views: 0,
    tags: ["Personal Story", "Hope", "Recovery"],
  },
  {
    id: 3,
    title: "Supporting a Loved One Through Recovery",
    author: "Dr. Michael Chen",
    authorType: "therapist",
    category: "Support",
    status: "pending",
    excerpt: "How to provide meaningful support to survivors while taking care of your own mental health.",
    content: "Full article content here...",
    submitDate: "2024-01-23",
    views: 0,
    tags: ["Family Support", "Communication", "Boundaries"],
  },
]

export default function ContentManagementPage() {
  const [articles, setArticles] = useState(mockArticles)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterCategory, setFilterCategory] = useState("all")
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null)
  const [reviewMode, setReviewMode] = useState(false)

  const filteredArticles = articles.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.author.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || article.status === filterStatus
    const matchesCategory = filterCategory === "all" || article.category === filterCategory

    return matchesSearch && matchesStatus && matchesCategory
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      case "draft":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleArticleAction = (articleId: number, action: string, reason?: string) => {
    setArticles(
      articles.map((article) => {
        if (article.id === articleId) {
          switch (action) {
            case "approve":
              return {
                ...article,
                status: "published" as const,
                publishDate: new Date().toISOString().split("T")[0],
              }
            case "reject":
              return { ...article, status: "rejected" as const }
            default:
              return article
          }
        }
        return article
      }),
    )

    setReviewMode(false)
    setSelectedArticle(null)
    alert(`Article ${action} action completed`)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Content Management</h1>
          <p className="text-gray-600">Review, approve, and manage platform content</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Articles</p>
                  <p className="text-2xl font-bold text-gray-900">{articles.length}</p>
                </div>
                <FileText className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Published</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {articles.filter((a) => a.status === "published").length}
                  </p>
                </div>
                <Check className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pending Review</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {articles.filter((a) => a.status === "pending").length}
                  </p>
                </div>
                <Calendar className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Views</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {articles.reduce((sum, a) => sum + a.views, 0).toLocaleString()}
                  </p>
                </div>
                <Eye className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Article List */}
          <div className="lg:col-span-2">
            {/* Filters */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Filter className="h-5 w-5 mr-2" />
                  Filter Content
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Search articles"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    <select
                      className="w-full p-2 border border-gray-300 rounded-md"
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                    >
                      <option value="all">All Statuses</option>
                      <option value="published">Published</option>
                      <option value="pending">Pending</option>
                      <option value="rejected">Rejected</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                    <select
                      className="w-full p-2 border border-gray-300 rounded-md"
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value)}
                    >
                      <option value="all">All Categories</option>
                      <option value="Legal">Legal</option>
                      <option value="Mental Health">Mental Health</option>
                      <option value="Personal Stories">Personal Stories</option>
                      <option value="Support">Support</option>
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Articles List */}
            <Card>
              <CardHeader>
                <CardTitle>Articles ({filteredArticles.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredArticles.map((article) => (
                    <div key={article.id} className="border rounded-lg p-4 hover:bg-gray-50">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-medium text-gray-900">{article.title}</h3>
                        <Badge className={getStatusColor(article.status)}>{article.status}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{article.excerpt}</p>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex items-center space-x-4">
                          <span>By {article.author}</span>
                          <span>{article.category}</span>
                          <span>{new Date(article.submitDate).toLocaleDateString()}</span>
                          {article.views > 0 && <span>{article.views} views</span>}
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setSelectedArticle(article)
                              setReviewMode(true)
                            }}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          {article.status === "pending" && (
                            <>
                              <Button
                                size="sm"
                                className="bg-green-600 hover:bg-green-700"
                                onClick={() => handleArticleAction(article.id, "approve")}
                              >
                                <Check className="h-4 w-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="text-red-600 border-red-600 hover:bg-red-50 bg-transparent"
                                onClick={() => handleArticleAction(article.id, "reject")}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Article Review Panel */}
          <div>
            {reviewMode && selectedArticle ? (
              <Card>
                <CardHeader>
                  <CardTitle>Review Article</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">{selectedArticle.title}</h3>
                      <div className="flex items-center space-x-2 mb-4">
                        <Badge className={getStatusColor(selectedArticle.status)}>{selectedArticle.status}</Badge>
                        <Badge variant="outline">{selectedArticle.category}</Badge>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Author</h4>
                      <p className="text-sm text-gray-600">{selectedArticle.author}</p>
                      <p className="text-xs text-gray-500 capitalize">{selectedArticle.authorType}</p>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Excerpt</h4>
                      <p className="text-sm text-gray-600">{selectedArticle.excerpt}</p>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Content Preview</h4>
                      <div className="bg-gray-50 p-3 rounded text-sm text-gray-600 max-h-40 overflow-y-auto">
                        {selectedArticle.content}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Tags</h4>
                      <div className="flex flex-wrap gap-1">
                        {selectedArticle.tags.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {selectedArticle.status === "pending" && (
                      <div className="space-y-3 pt-4 border-t">
                        <Button
                          className="w-full bg-green-600 hover:bg-green-700"
                          onClick={() => handleArticleAction(selectedArticle.id, "approve")}
                        >
                          <Check className="h-4 w-4 mr-2" />
                          Approve & Publish
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full text-red-600 border-red-600 hover:bg-red-50 bg-transparent"
                          onClick={() => handleArticleAction(selectedArticle.id, "reject")}
                        >
                          <X className="h-4 w-4 mr-2" />
                          Reject Article
                        </Button>
                      </div>
                    )}

                    <Button
                      variant="outline"
                      className="w-full bg-transparent"
                      onClick={() => {
                        setReviewMode(false)
                        setSelectedArticle(null)
                      }}
                    >
                      Close Review
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">
                      <FileText className="h-4 w-4 mr-2" />
                      Create New Article
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      <Edit className="h-4 w-4 mr-2" />
                      Bulk Edit
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      <Calendar className="h-4 w-4 mr-2" />
                      Schedule Posts
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Content Stats */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Content Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">This Week</span>
                    <span className="font-medium">12 new articles</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Pending Review</span>
                    <span className="font-medium text-yellow-600">
                      {articles.filter((a) => a.status === "pending").length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Most Popular</span>
                    <span className="font-medium">Legal Rights</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Avg. Views</span>
                    <span className="font-medium">
                      {Math.round(articles.reduce((sum, a) => sum + a.views, 0) / articles.length)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
