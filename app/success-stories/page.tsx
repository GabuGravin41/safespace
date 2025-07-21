import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Quote, Heart, Star } from "lucide-react"

interface Story {
  id: number
  title: string
  excerpt: string
  category: string
  timeframe: string
  supportType: string[]
}

const stories: Story[] = [
  {
    id: 1,
    title: "Finding My Voice Again",
    excerpt:
      "Through therapy and legal support from SafeHaven, I was able to rebuild my confidence and pursue justice. The professionals here didn't just help me heal—they helped me find my strength.",
    category: "Healing Journey",
    timeframe: "6 months of support",
    supportType: ["Therapy", "Legal Advocacy"],
  },
  {
    id: 2,
    title: "From Survivor to Advocate",
    excerpt:
      "The support I received helped me not only heal but also find my purpose in helping others. I now volunteer with organizations that support survivors, turning my experience into a force for good.",
    category: "Empowerment",
    timeframe: "1 year of support",
    supportType: ["Counseling", "Support Groups"],
  },
  {
    id: 3,
    title: "Reclaiming My Education",
    excerpt:
      "After my assault, I thought my dreams of finishing college were over. The counselors and advocates at SafeHaven helped me navigate accommodations and support systems. I graduated with honors.",
    category: "Academic Success",
    timeframe: "2 years of support",
    supportType: ["Academic Advocacy", "Therapy"],
  },
  {
    id: 4,
    title: "Building Healthy Relationships",
    excerpt:
      "I learned that healing isn't just about dealing with trauma—it's about learning to trust again. The therapy I received helped me build healthy relationships and find love again.",
    category: "Relationships",
    timeframe: "18 months of support",
    supportType: ["Therapy", "Support Groups"],
  },
]

export default function SuccessStoriesPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Stories of Hope & Healing</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real stories from survivors who found support, healing, and empowerment through our community. All stories
            are shared with permission and some details have been changed to protect privacy.
          </p>
        </div>

        {/* Impact Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-purple-600 mb-2">2,500+</div>
              <div className="text-gray-600">Survivors Supported</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-green-600 mb-2">95%</div>
              <div className="text-gray-600">Report Improved Well-being</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-blue-600 mb-2">87%</div>
              <div className="text-gray-600">Successfully Completed Goals</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-pink-600 mb-2">1,200+</div>
              <div className="text-gray-600">Now Help Others</div>
            </CardContent>
          </Card>
        </div>

        {/* Featured Quote */}
        <Card className="mb-12 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
          <CardContent className="p-8 text-center">
            <Quote className="h-12 w-12 mx-auto mb-4 opacity-80" />
            <blockquote className="text-xl md:text-2xl font-medium mb-4">
              "SafeHaven didn't just give me resources—they gave me hope. They showed me that healing is possible and
              that I deserve support. Today, I'm not just surviving, I'm thriving."
            </blockquote>
            <cite className="text-lg opacity-90">— Sarah, Survivor and Advocate</cite>
          </CardContent>
        </Card>

        {/* Success Stories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {stories.map((story) => (
            <Card key={story.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="secondary">{story.category}</Badge>
                  <div className="flex items-center text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                </div>
                <CardTitle className="text-xl">{story.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4 leading-relaxed">{story.excerpt}</p>

                <div className="space-y-2">
                  <div className="flex items-center text-sm text-gray-500">
                    <Heart className="h-4 w-4 mr-2" />
                    <span>{story.timeframe}</span>
                  </div>

                  <div>
                    <span className="text-sm font-medium text-gray-700">Support received: </span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {story.supportType.map((type, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {type}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <Card className="text-center">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Story Matters</h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              If you're ready to share your story of healing and hope, we'd be honored to help you tell it. Your
              experience could inspire and help other survivors on their journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-md font-medium">
                Share Your Story
              </button>
              <button className="border border-purple-600 text-purple-600 hover:bg-purple-50 px-6 py-3 rounded-md font-medium">
                Get Support Today
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
