import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Users, BookOpen, Phone, Shield, UserCheck } from "lucide-react"

export default function HomePage() {
  const features = [
    {
      icon: UserCheck,
      title: "Professional Support",
      description:
        "Connect with licensed therapists, counselors, and legal professionals who volunteer their time to help survivors.",
    },
    {
      icon: BookOpen,
      title: "Educational Resources",
      description:
        "Access articles, guides, and educational materials about healing, legal rights, and support strategies.",
    },
    {
      icon: Users,
      title: "Community Support",
      description: "Join a supportive community of survivors and allies working together toward healing and justice.",
    },
    {
      icon: Shield,
      title: "Safe & Confidential",
      description: "Your privacy and safety are our top priorities. All interactions are secure and confidential.",
    },
  ]

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">You Are Not Alone</h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              SafeHaven connects survivors of sexual assault with professional support, resources, and a community that
              understands. Help is available, and healing is possible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-purple-600 hover:bg-gray-100">
                <Link href="/find-help">Get Help Now</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-purple-600 bg-transparent"
              >
                <Link href="/resources">Browse Resources</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Crisis Banner */}
      <section className="bg-red-600 text-white py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center space-x-4 text-center">
            <Phone className="h-5 w-5" />
            <span className="font-semibold">Crisis Support: Call 1-800-656-HOPE (4673) or Text HOME to 741741</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How We Support You</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our platform provides comprehensive support through professional connections, educational resources, and a
              safe community environment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <feature.icon className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Ready to Take the Next Step?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Whether you're seeking support, want to help others, or need immediate assistance, we're here to connect you
            with the right resources.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-purple-600 hover:bg-purple-700">
              <Link href="/find-help">Find Professional Help</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/volunteer">Volunteer as a Professional</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
