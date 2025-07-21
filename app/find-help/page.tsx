"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { MapPin, Phone, Mail, Star, Filter, Info } from "lucide-react" // Import Info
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
}

const mockProfessionals: Professional[] = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    type: "therapist",
    specialties: ["Trauma Therapy", "PTSD", "Anxiety"],
    location: "New York, NY",
    rating: 4.9,
    availability: "Available this week",
    phone: "(555) 123-4567",
    email: "sarah.johnson@safespace.org",
    bio: "Licensed clinical psychologist with 10+ years experience in trauma recovery.",
    profileImage: "/placeholder.svg?height=150&width=150",
  },
  {
    id: 2,
    name: "Attorney Maria Rodriguez",
    type: "lawyer",
    specialties: ["Sexual Assault Cases", "Victim Rights", "Criminal Law"],
    location: "Los Angeles, CA",
    rating: 4.8,
    availability: "Available next week",
    phone: "(555) 987-6543",
    email: "maria.rodriguez@safespace.org",
    bio: "Experienced attorney specializing in supporting survivors through legal processes.",
    profileImage: "/placeholder.svg?height=150&width=150",
  },
  {
    id: 3,
    name: "Lisa Chen, LCSW",
    type: "counselor",
    specialties: ["Crisis Counseling", "Support Groups", "Family Therapy"],
    location: "Chicago, IL",
    rating: 4.7,
    availability: "Available today",
    phone: "(555) 456-7890",
    email: "lisa.chen@safespace.org",
    bio: "Licensed clinical social worker focused on immediate crisis support and long-term healing.",
    profileImage: "/placeholder.svg?height=150&width=150",
  },
]

export default function FindHelpPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedType, setSelectedType] = useState<string>("all")
  const [selectedLocation, setSelectedLocation] = useState("")

  const filteredProfessionals = mockProfessionals.filter((professional) => {
    const matchesSearch =
      professional.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      professional.specialties.some((specialty) => specialty.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesType = selectedType === "all" || professional.type === selectedType
    const matchesLocation =
      !selectedLocation || professional.location.toLowerCase().includes(selectedLocation.toLowerCase())

    return matchesSearch && matchesType && matchesLocation
  })

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Find Professional Help</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Connect with licensed professionals who volunteer their time to support survivors. All services are provided
            free of charge.
          </p>
        </div>

        {/* Volunteer Reminder */}
        <Alert className="mb-8 bg-blue-50 border-blue-200 text-blue-800">
          <Info className="h-4 w-4" />
          <AlertTitle>Important Note</AlertTitle>
          <AlertDescription>
            Our professionals volunteer their time and expertise to support you. Please be respectful and mindful of
            their commitment.
          </AlertDescription>
        </Alert>

        {/* Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Filter className="h-5 w-5 mr-2" />
              Find the Right Professional
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Search by name or specialty</label>
                <Input
                  placeholder="e.g., trauma therapy, legal advice"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Professional Type</label>
                <select
                  className="w-full p-2 border border-gray-300 rounded-md"
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                >
                  <option value="all">All Professionals</option>
                  <option value="therapist">Therapists</option>
                  <option value="lawyer">Lawyers</option>
                  <option value="counselor">Counselors</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <Input
                  placeholder="City, State"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Professional Listings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProfessionals.map((professional) => (
            <Card key={professional.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start space-x-4">
                  <img
                    src={professional.profileImage || "/placeholder.svg"}
                    alt={professional.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-xl">{professional.name}</CardTitle>
                        <div className="flex items-center mt-2">
                          <Badge variant="secondary" className="mr-2 capitalize">
                            {professional.type}
                          </Badge>
                          <div className="flex items-center">
                            <Star className="h-4 w-4 text-yellow-400 fill-current" />
                            <span className="ml-1 text-sm text-gray-600">{professional.rating}</span>
                          </div>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-green-600 border-green-600">
                        {professional.availability}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">{professional.bio}</p>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Specialties:</h4>
                  <div className="flex flex-wrap gap-2">
                    {professional.specialties.map((specialty, index) => (
                      <Badge key={index} variant="outline">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600">
                    <MapPin className="h-4 w-4 mr-2" />
                    {professional.location}
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Phone className="h-4 w-4 mr-2" />
                    {professional.phone}
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Mail className="h-4 w-4 mr-2" />
                    {professional.email}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    className="flex-1 bg-purple-600 hover:bg-purple-700"
                    onClick={() => (window.location.href = `/appointments?professional=${professional.id}`)}
                  >
                    Book Appointment
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 bg-transparent"
                    onClick={() => (window.location.href = `/professionals/${professional.id}`)}
                  >
                    View Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProfessionals.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              No professionals found matching your criteria. Please try adjusting your filters.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
