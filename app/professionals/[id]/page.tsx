"use client"

import { useParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Phone, Mail, Star, Calendar, Clock, Award, BookOpen, Info } from "lucide-react" // Import Info
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert" // Import Alert components

interface Professional {
  id: number
  name: string
  type: "therapist" | "lawyer" | "counselor"
  specialties: string[]
  location: string
  rating: number
  availability: string
  phone: string
  email: string
  bio: string
  profileImage: string
  education: string[]
  experience: string
  languages: string[]
  approach: string
  credentials: string[]
  reviews: Review[]
}

interface Review {
  id: number
  rating: number
  comment: string
  date: string
  anonymous: boolean
}

const mockProfessionals: Professional[] = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    type: "therapist",
    specialties: ["Trauma Therapy", "PTSD", "Anxiety", "Depression"],
    location: "New York, NY",
    rating: 4.9,
    availability: "Available this week",
    phone: "(555) 123-4567",
    email: "sarah.johnson@safespace.org",
    bio: "Dr. Sarah Johnson is a licensed clinical psychologist with over 10 years of experience specializing in trauma recovery and PTSD treatment. She has dedicated her career to helping survivors of sexual assault rebuild their lives and find healing.",
    profileImage: "/placeholder.svg?height=200&width=200",
    education: ["Ph.D. in Clinical Psychology - Harvard University", "M.A. in Psychology - Columbia University"],
    experience: "10+ years",
    languages: ["English", "Spanish"],
    approach:
      "I use evidence-based approaches including Cognitive Behavioral Therapy (CBT), Eye Movement Desensitization and Reprocessing (EMDR), and trauma-informed care to help survivors process their experiences and develop healthy coping strategies.",
    credentials: ["Licensed Clinical Psychologist", "EMDR Certified Therapist", "Trauma-Informed Care Specialist"],
    reviews: [
      {
        id: 1,
        rating: 5,
        comment:
          "Dr. Johnson helped me through the darkest period of my life. Her compassionate approach and expertise made all the difference.",
        date: "2024-01-10",
        anonymous: true,
      },
      {
        id: 2,
        rating: 5,
        comment: "Professional, understanding, and incredibly skilled. I'm grateful for her support.",
        date: "2024-01-05",
        anonymous: true,
      },
    ],
  },
  {
    id: 2,
    name: "Attorney Maria Rodriguez",
    type: "lawyer",
    specialties: ["Sexual Assault Cases", "Victim Rights", "Criminal Law", "Civil Litigation"],
    location: "Los Angeles, CA",
    rating: 4.8,
    availability: "Available next week",
    phone: "(555) 987-6543",
    email: "maria.rodriguez@safespace.org",
    bio: "Attorney Maria Rodriguez has been fighting for survivors' rights for over 12 years. She specializes in sexual assault cases and has successfully represented hundreds of survivors in both criminal and civil proceedings.",
    profileImage: "/placeholder.svg?height=200&width=200",
    education: ["J.D. - UCLA School of Law", "B.A. in Political Science - UC Berkeley"],
    experience: "12+ years",
    languages: ["English", "Spanish"],
    approach:
      "I believe every survivor deserves justice and support. My approach focuses on empowering survivors throughout the legal process while ensuring their voices are heard and their rights are protected.",
    credentials: ["Licensed Attorney", "Victim Rights Advocate", "Criminal Law Specialist"],
    reviews: [
      {
        id: 1,
        rating: 5,
        comment: "Maria fought tirelessly for my case. Her dedication and expertise were invaluable.",
        date: "2024-01-08",
        anonymous: true,
      },
    ],
  },
]

export default function ProfessionalProfilePage() {
  const params = useParams()
  const professionalId = Number.parseInt(params.id as string)
  const professional = mockProfessionals.find((p) => p.id === professionalId)

  if (!professional) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Professional Not Found</h1>
          <Button onClick={() => (window.location.href = "/find-help")}>Back to Find Help</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Volunteer Reminder */}
        <Alert className="mb-8 bg-blue-50 border-blue-200 text-blue-800">
          <Info className="h-4 w-4" />
          <AlertTitle>Important Note</AlertTitle>
          <AlertDescription>
            This professional volunteers their time and expertise to support you. Please be respectful and mindful of
            their commitment.
          </AlertDescription>
        </Alert>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Profile */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start space-x-6">
                  <img
                    src={professional.profileImage || "/placeholder.svg"}
                    alt={professional.name}
                    className="w-32 h-32 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{professional.name}</h1>
                    <div className="flex items-center space-x-4 mb-4">
                      <Badge variant="secondary" className="capitalize text-lg px-3 py-1">
                        {professional.type}
                      </Badge>
                      <div className="flex items-center">
                        <Star className="h-5 w-5 text-yellow-400 fill-current" />
                        <span className="ml-1 text-lg font-medium">{professional.rating}</span>
                        <span className="ml-1 text-gray-600">({professional.reviews.length} reviews)</span>
                      </div>
                    </div>
                    <div className="space-y-2 text-gray-600">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2" />
                        {professional.location}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-2" />
                        {professional.experience} experience
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2" />
                        {professional.availability}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* About */}
            <Card>
              <CardHeader>
                <CardTitle>About</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">{professional.bio}</p>
              </CardContent>
            </Card>

            {/* Approach */}
            <Card>
              <CardHeader>
                <CardTitle>Treatment Approach</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">{professional.approach}</p>
              </CardContent>
            </Card>

            {/* Specialties */}
            <Card>
              <CardHeader>
                <CardTitle>Specialties</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {professional.specialties.map((specialty, index) => (
                    <Badge key={index} variant="outline" className="text-sm">
                      {specialty}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Reviews */}
            <Card>
              <CardHeader>
                <CardTitle>Reviews</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {professional.reviews.map((review) => (
                    <div key={review.id} className="border-b border-gray-200 pb-4 last:border-b-0">
                      <div className="flex items-center mb-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < review.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="ml-2 text-sm text-gray-600">{review.date}</span>
                      </div>
                      <p className="text-gray-600 italic">"{review.comment}"</p>
                      <p className="text-xs text-gray-500 mt-1">
                        - {review.anonymous ? "Anonymous" : "Verified Client"}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact & Booking */}
            <Card>
              <CardHeader>
                <CardTitle>Book Appointment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button
                  className="w-full bg-purple-600 hover:bg-purple-700"
                  onClick={() => (window.location.href = `/appointments?professional=${professional.id}`)}
                >
                  Schedule Session
                </Button>
                <Button
                  variant="outline"
                  className="w-full bg-transparent"
                  onClick={() => (window.location.href = `/contact?professional=${professional.id}`)}
                >
                  Send Message
                </Button>

                <div className="pt-4 border-t space-y-2">
                  <div className="flex items-center text-sm text-gray-600">
                    <Phone className="h-4 w-4 mr-2" />
                    {professional.phone}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Mail className="h-4 w-4 mr-2" />
                    {professional.email}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Credentials */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="h-5 w-5 mr-2" />
                  Credentials
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {professional.credentials.map((credential, index) => (
                    <li key={index} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      {credential}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Education */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BookOpen className="h-5 w-5 mr-2" />
                  Education
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {professional.education.map((edu, index) => (
                    <li key={index} className="text-sm text-gray-600">
                      {edu}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Languages */}
            <Card>
              <CardHeader>
                <CardTitle>Languages</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {professional.languages.map((language, index) => (
                    <Badge key={index} variant="outline" className="text-sm">
                      {language}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
