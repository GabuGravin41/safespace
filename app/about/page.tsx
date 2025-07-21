import { Card, CardContent } from "@/components/ui/card"
import { Heart, Shield, Users, Target } from "lucide-react"

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Compassion",
      description: "We approach every interaction with empathy, understanding, and genuine care for survivors.",
    },
    {
      icon: Shield,
      title: "Safety",
      description: "Your safety and privacy are our highest priorities in everything we do.",
    },
    {
      icon: Users,
      title: "Community",
      description: "We believe in the power of connection and support from those who understand.",
    },
    {
      icon: Target,
      title: "Empowerment",
      description: "We provide tools and resources to help survivors reclaim their power and heal.",
    },
  ]

  const team = [
    {
      name: "Dr. Emily Rodriguez",
      role: "Founder & Clinical Director",
      bio: "Licensed psychologist with 15+ years in trauma recovery. Founded SafeHaven after seeing the need for accessible, professional support.",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      name: "Attorney James Wilson",
      role: "Legal Director",
      bio: "Former prosecutor specializing in sexual assault cases. Now dedicates his practice to supporting survivors through legal processes.",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      name: "Maria Santos, LCSW",
      role: "Community Outreach Director",
      bio: "Licensed clinical social worker focused on crisis intervention and community education programs.",
      image: "/placeholder.svg?height=200&width=200",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About SafeHaven</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              We believe every survivor deserves access to professional support, resources, and a community that
              understands their journey.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              SafeHaven was created to bridge the gap between survivors of sexual assault and the professional support
              they need. We connect survivors with volunteer licensed therapists, counselors, and attorneys who provide
              their services free of charge. Our platform also serves as a comprehensive resource hub, offering
              educational materials, support articles, and a safe community for healing and empowerment.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <value.icon className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Leadership Team</h2>
            <p className="text-xl text-gray-600">Dedicated professionals committed to supporting survivors</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-purple-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="bg-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Impact</h2>
            <p className="text-xl">Making a difference in survivors' lives every day</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">2,500+</div>
              <div className="text-lg">Survivors Supported</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">150+</div>
              <div className="text-lg">Volunteer Professionals</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-lg">Educational Resources</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-lg">Support Available</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
