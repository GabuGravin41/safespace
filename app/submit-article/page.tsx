"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FileText, Upload } from "lucide-react"

export default function SubmitArticlePage() {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    content: "",
    authorName: "",
    authorType: "volunteer",
    anonymous: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Article submitted:", formData)
    alert("Thank you! Your article has been submitted for review. We'll notify you once it's published.")
    // Reset form
    setFormData({
      title: "",
      category: "",
      content: "",
      authorName: "",
      authorType: "volunteer",
      anonymous: false,
    })
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Submit Your Article</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Share your knowledge, experience, or insights to help other survivors. Your voice matters.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="h-5 w-5 mr-2" />
              Article Submission
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Article Title *</label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Enter a compelling title for your article"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                  <select
                    className="w-full p-2 border border-gray-300 rounded-md"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    required
                  >
                    <option value="">Select a category</option>
                    <option value="Personal Stories">Personal Stories</option>
                    <option value="Mental Health">Mental Health</option>
                    <option value="Legal">Legal Information</option>
                    <option value="Support">Support & Resources</option>
                    <option value="Recovery">Recovery Journey</option>
                    <option value="Advocacy">Advocacy & Awareness</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Author Type *</label>
                  <select
                    className="w-full p-2 border border-gray-300 rounded-md"
                    value={formData.authorType}
                    onChange={(e) => setFormData({ ...formData, authorType: e.target.value })}
                    required
                  >
                    <option value="volunteer">Volunteer</option>
                    <option value="survivor">Survivor</option>
                    <option value="professional">Professional</option>
                    <option value="advocate">Advocate</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Author Name</label>
                <Input
                  value={formData.authorName}
                  onChange={(e) => setFormData({ ...formData, authorName: e.target.value })}
                  placeholder="Your name (leave blank if you prefer to remain anonymous)"
                />
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="anonymous"
                  checked={formData.anonymous}
                  onChange={(e) => setFormData({ ...formData, anonymous: e.target.checked })}
                  className="h-4 w-4 text-purple-600 rounded"
                />
                <label htmlFor="anonymous" className="ml-2 text-sm text-gray-600">
                  Publish this article anonymously
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Article Content *</label>
                <Textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Write your article content here. Share your story, insights, or helpful information..."
                  rows={12}
                  required
                />
                <p className="text-sm text-gray-500 mt-1">Minimum 200 words recommended</p>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Submission Guidelines:</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Articles will be reviewed within 3-5 business days</li>
                  <li>• Content should be supportive and appropriate for survivors</li>
                  <li>• Personal stories should focus on healing and hope</li>
                  <li>• Professional advice should be evidence-based</li>
                  <li>• We reserve the right to edit for clarity and length</li>
                </ul>
              </div>

              <div className="flex gap-4">
                <Button type="submit" className="flex-1 bg-purple-600 hover:bg-purple-700">
                  <Upload className="h-4 w-4 mr-2" />
                  Submit Article
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="bg-transparent"
                  onClick={() => (window.location.href = "/resources")}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
