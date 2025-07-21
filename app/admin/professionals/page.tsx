"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Shield, Search, Filter, Eye, Check, X, Mail, Phone, MapPin, Star, Calendar, Award } from "lucide-react"

interface Professional {
  id: number
  name: string
  email: string
  phone: string
  type: "therapist" | "lawyer" | "counselor"
  specialties: string[]
  location: string
  status: "active" | "pending" | "suspended" | "under_review"
  applicationDate: string
  approvalDate?: string
  licenseNumber: string
  experience: string
  rating: number
  appointmentsCount: number
  profileImage: string
  credentials: string[]
}

const mockProfessionals: Professional[] = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    email: "sarah.johnson@safespace.org",
    phone: "(555) 123-4567",
    type: "therapist",
    specialties: ["Trauma Therapy", "PTSD", "Anxiety"],
    location: "New York, NY",
    status: "active",
    applicationDate: "2023-12-01",
    approvalDate: "2023-12-05",
    licenseNumber: "PSY12345",
    experience: "10+ years",
    rating: 4.9,
    appointmentsCount: 45,
    profileImage: "/placeholder.svg?height=150&width=150",
    credentials: ["Licensed Clinical Psychologist", "EMDR Certified"],
  },
  {
    id: 2,
    name: "Attorney Maria Rodriguez",
    email: "maria.rodriguez@safespace.org",
    phone: "(555) 987-6543",
    type: "lawyer",
    specialties: ["Sexual Assault Cases", "Victim Rights"],
    location: "Los Angeles, CA",
    status: "active",
    applicationDate: "2023-11-15",
    approvalDate: "2023-11-20",
    licenseNumber: "LAW67890",
    experience: "12+ years",
    rating: 4.8,
    appointmentsCount: 32,
    profileImage: "/placeholder.svg?height=150&width=150",
    credentials: ["Licensed Attorney", "Victim Rights Advocate"],
  },
  {
    id: 3,
    name: "Dr. Michael Chen",
    email: "m.chen@email.com",
    phone: "(555) 456-7890",
    type: "therapist",
    specialties: ["Crisis Counseling", "Family Therapy"],
    location: "Chicago, IL",
    status: "pending",
    applicationDate: "2024-01-20",
    licenseNumber: "PSY54321",
    experience: "8+ years",
    rating: 0,
    appointmentsCount: 0,
    profileImage: "/placeholder.svg?height=150&width=150",
    credentials: ["Licensed Clinical Social Worker"],
  },
]

export default function ProfessionalManagementPage() {
  const [professionals, setProfessionals] = useState(mockProfessionals)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")
  const [selectedProfessional, setSelectedProfessional] = useState<Professional | null>(null)

  const filteredProfessionals = professionals.filter((prof) => {
    const matchesSearch =
      prof.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prof.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === "all" || prof.type === filterType
    const matchesStatus = filterStatus === "all" || prof.status === filterStatus

    return matchesSearch && matchesType && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "suspended":
        return "bg-red-100 text-red-800"
      case "under_review":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleProfessionalAction = (professionalId: number, action: string) => {
    setProfessionals(
      professionals.map((prof) => {
        if (prof.id === professionalId) {
          switch (action) {
            case "approve":
              return {
                ...prof,
                status: "active" as const,
                approvalDate: new Date().toISOString().split("T")[0],
              }
            case "reject":
              return { ...prof, status: "suspended" as const }
            case "suspend":
              return { ...prof, status: "suspended" as const }
            case "reactivate":
              return { ...prof, status: "active" as const }
            default:
              return prof
          }
        }
        return prof
      }),
    )

    alert(`Professional ${action} action completed`)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Professional Management</h1>
          <p className="text-gray-600">Manage professional applications, credentials, and status</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Professionals</p>
                  <p className="text-2xl font-bold text-gray-900">{professionals.length}</p>
                </div>
                <Shield className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {professionals.filter((p) => p.status === "active").length}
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
                  <p className="text-sm font-medium text-gray-600">Pending</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {professionals.filter((p) => p.status === "pending").length}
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
                  <p className="text-sm font-medium text-gray-600">Avg Rating</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {(
                      professionals.filter((p) => p.rating > 0).reduce((sum, p) => sum + p.rating, 0) /
                        professionals.filter((p) => p.rating > 0).length || 0
                    ).toFixed(1)}
                  </p>
                </div>
                <Star className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Professionals List */}
          <div className="lg:col-span-2">
            {/* Filters */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Filter className="h-5 w-5 mr-2" />
                  Filter Professionals
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Search professionals"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                    <select
                      className="w-full p-2 border border-gray-300 rounded-md"
                      value={filterType}
                      onChange={(e) => setFilterType(e.target.value)}
                    >
                      <option value="all">All Types</option>
                      <option value="therapist">Therapists</option>
                      <option value="lawyer">Lawyers</option>
                      <option value="counselor">Counselors</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    <select
                      className="w-full p-2 border border-gray-300 rounded-md"
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                    >
                      <option value="all">All Statuses</option>
                      <option value="active">Active</option>
                      <option value="pending">Pending</option>
                      <option value="suspended">Suspended</option>
                      <option value="under_review">Under Review</option>
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Professionals List */}
            <Card>
              <CardHeader>
                <CardTitle>Professionals ({filteredProfessionals.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredProfessionals.map((professional) => (
                    <div key={professional.id} className="border rounded-lg p-4 hover:bg-gray-50">
                      <div className="flex items-start space-x-4">
                        <img
                          src={professional.profileImage || "/placeholder.svg"}
                          alt={professional.name}
                          className="w-16 h-16 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="font-medium text-gray-900">{professional.name}</h3>
                              <p className="text-sm text-gray-600 capitalize">{professional.type}</p>
                            </div>
                            <Badge className={getStatusColor(professional.status)}>
                              {professional.status.replace("_", " ")}
                            </Badge>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                            <div className="space-y-1">
                              <div className="flex items-center">
                                <Mail className="h-4 w-4 mr-2" />
                                {professional.email}
                              </div>
                              <div className="flex items-center">
                                <Phone className="h-4 w-4 mr-2" />
                                {professional.phone}
                              </div>
                              <div className="flex items-center">
                                <MapPin className="h-4 w-4 mr-2" />
                                {professional.location}
                              </div>
                            </div>
                            <div className="space-y-1">
                              <div>License: {professional.licenseNumber}</div>
                              <div>Experience: {professional.experience}</div>
                              {professional.rating > 0 && (
                                <div className="flex items-center">
                                  <Star className="h-4 w-4 text-yellow-400 mr-1" />
                                  {professional.rating} ({professional.appointmentsCount} appointments)
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="mb-3">
                            <div className="flex flex-wrap gap-1">
                              {professional.specialties.map((specialty, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {specialty}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="text-xs text-gray-500">
                              Applied: {new Date(professional.applicationDate).toLocaleDateString()}
                              {professional.approvalDate && (
                                <span> • Approved: {new Date(professional.approvalDate).toLocaleDateString()}</span>
                              )}
                            </div>
                            <div className="flex items-center space-x-2">
                              <Button size="sm" variant="outline" onClick={() => setSelectedProfessional(professional)}>
                                <Eye className="h-4 w-4" />
                              </Button>
                              {professional.status === "pending" && (
                                <>
                                  <Button
                                    size="sm"
                                    className="bg-green-600 hover:bg-green-700"
                                    onClick={() => handleProfessionalAction(professional.id, "approve")}
                                  >
                                    <Check className="h-4 w-4" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="text-red-600 border-red-600 hover:bg-red-50 bg-transparent"
                                    onClick={() => handleProfessionalAction(professional.id, "reject")}
                                  >
                                    <X className="h-4 w-4" />
                                  </Button>
                                </>
                              )}
                              {professional.status === "active" && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="text-red-600 border-red-600 hover:bg-red-50 bg-transparent"
                                  onClick={() => handleProfessionalAction(professional.id, "suspend")}
                                >
                                  Suspend
                                </Button>
                              )}
                              {professional.status === "suspended" && (
                                <Button
                                  size="sm"
                                  className="bg-green-600 hover:bg-green-700"
                                  onClick={() => handleProfessionalAction(professional.id, "reactivate")}
                                >
                                  Reactivate
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Professional Details Panel */}
          <div>
            {selectedProfessional ? (
              <Card>
                <CardHeader>
                  <CardTitle>Professional Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <img
                        src={selectedProfessional.profileImage || "/placeholder.svg"}
                        alt={selectedProfessional.name}
                        className="w-20 h-20 rounded-full mx-auto mb-3 object-cover"
                      />
                      <h3 className="font-medium text-gray-900">{selectedProfessional.name}</h3>
                      <Badge className={getStatusColor(selectedProfessional.status)}>
                        {selectedProfessional.status.replace("_", " ")}
                      </Badge>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Contact Information</h4>
                      <div className="space-y-1 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Mail className="h-4 w-4 mr-2" />
                          {selectedProfessional.email}
                        </div>
                        <div className="flex items-center">
                          <Phone className="h-4 w-4 mr-2" />
                          {selectedProfessional.phone}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-2" />
                          {selectedProfessional.location}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Professional Info</h4>
                      <div className="space-y-1 text-sm text-gray-600">
                        <div>
                          Type: <span className="capitalize">{selectedProfessional.type}</span>
                        </div>
                        <div>License: {selectedProfessional.licenseNumber}</div>
                        <div>Experience: {selectedProfessional.experience}</div>
                        {selectedProfessional.rating > 0 && (
                          <div className="flex items-center">
                            <Star className="h-4 w-4 text-yellow-400 mr-1" />
                            {selectedProfessional.rating} rating
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Specialties</h4>
                      <div className="flex flex-wrap gap-1">
                        {selectedProfessional.specialties.map((specialty, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Credentials</h4>
                      <div className="space-y-1">
                        {selectedProfessional.credentials.map((credential, index) => (
                          <div key={index} className="flex items-center text-sm text-gray-600">
                            <Award className="h-4 w-4 mr-2 text-green-600" />
                            {credential}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Activity</h4>
                      <div className="space-y-1 text-sm text-gray-600">
                        <div>Appointments: {selectedProfessional.appointmentsCount}</div>
                        <div>Applied: {new Date(selectedProfessional.applicationDate).toLocaleDateString()}</div>
                        {selectedProfessional.approvalDate && (
                          <div>Approved: {new Date(selectedProfessional.approvalDate).toLocaleDateString()}</div>
                        )}
                      </div>
                    </div>

                    {selectedProfessional.status === "pending" && (
                      <div className="space-y-2 pt-4 border-t">
                        <Button
                          className="w-full bg-green-600 hover:bg-green-700"
                          onClick={() => handleProfessionalAction(selectedProfessional.id, "approve")}
                        >
                          <Check className="h-4 w-4 mr-2" />
                          Approve Application
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full text-red-600 border-red-600 hover:bg-red-50 bg-transparent"
                          onClick={() => handleProfessionalAction(selectedProfessional.id, "reject")}
                        >
                          <X className="h-4 w-4 mr-2" />
                          Reject Application
                        </Button>
                      </div>
                    )}

                    <Button
                      variant="outline"
                      className="w-full bg-transparent"
                      onClick={() => setSelectedProfessional(null)}
                    >
                      Close Details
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
                      <Shield className="h-4 w-4 mr-2" />
                      Add Professional
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      <Mail className="h-4 w-4 mr-2" />
                      Send Bulk Email
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      <Award className="h-4 w-4 mr-2" />
                      Verify Credentials
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Professional Stats */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Professional Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">This Month</span>
                    <span className="font-medium">5 new applications</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Approval Rate</span>
                    <span className="font-medium text-green-600">85%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Avg Response Time</span>
                    <span className="font-medium">2.3 days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Most Common Type</span>
                    <span className="font-medium">Therapists</span>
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
