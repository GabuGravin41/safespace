"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, User, Phone, Mail, Info } from "lucide-react" // Import Info
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert" // Import Alert components
import { sendEmail } from "@/actions/send-email" // Import sendEmail action

interface Professional {
  id: number
  name: string
  type: "therapist" | "lawyer" | "counselor"
  specialties: string[]
  availability: string[]
  phone: string
  email: string
}

const mockProfessionals: Professional[] = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    type: "therapist",
    specialties: ["Trauma Therapy", "PTSD", "Anxiety"],
    availability: ["Mon 9AM-5PM", "Wed 10AM-6PM", "Fri 9AM-3PM"],
    phone: "(555) 123-4567",
    email: "sarah.johnson@safespace.org",
  },
  {
    id: 2,
    name: "Attorney Maria Rodriguez",
    type: "lawyer",
    specialties: ["Sexual Assault Cases", "Victim Rights"],
    availability: ["Tue 9AM-4PM", "Thu 10AM-5PM"],
    phone: "(555) 987-6543",
    email: "maria.rodriguez@safespace.org",
  },
]

export default function AppointmentsPage() {
  const [selectedProfessional, setSelectedProfessional] = useState<Professional | null>(null)
  const [appointmentData, setAppointmentData] = useState({
    date: "",
    time: "",
    type: "video",
    reason: "",
    urgency: "normal",
    contactPreference: "email",
  })

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Booking appointment:", { professional: selectedProfessional, ...appointmentData })
    alert("Appointment request submitted! You will receive confirmation within 24 hours.")

    // Simulate sending an email notification
    if (selectedProfessional) {
      const emailBody = `
        Dear ${selectedProfessional.name},

        A new appointment request has been submitted by a user.

        Details:
        Date: ${appointmentData.date}
        Time: ${appointmentData.time}
        Session Type: ${appointmentData.type}
        Urgency: ${appointmentData.urgency}
        Reason: ${appointmentData.reason || "N/A"}
        Contact Preference: ${appointmentData.contactPreference}

        Please log in to your SafeSpace professional dashboard to view and confirm.

        Thank you for your invaluable service.

        Sincerely,
        The SafeSpace Team
      `
      await sendEmail({
        to: selectedProfessional.email,
        subject: "New SafeSpace Appointment Request",
        body: emailBody,
      })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Book an Appointment</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Schedule a confidential session with one of our professional volunteers. All appointments are free of
            charge.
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Professional Selection */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Choose a Professional</h2>
            <div className="space-y-4">
              {mockProfessionals.map((professional) => (
                <Card
                  key={professional.id}
                  className={`cursor-pointer transition-all ${
                    selectedProfessional?.id === professional.id
                      ? "ring-2 ring-purple-600 bg-purple-50"
                      : "hover:shadow-lg"
                  }`}
                  onClick={() => setSelectedProfessional(professional)}
                >
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{professional.name}</CardTitle>
                        <Badge variant="secondary" className="mt-1 capitalize">
                          {professional.type}
                        </Badge>
                      </div>
                      {selectedProfessional?.id === professional.id && (
                        <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-1">Specialties:</h4>
                        <div className="flex flex-wrap gap-1">
                          {professional.specialties.map((specialty, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {specialty}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium text-gray-900 mb-1">Availability:</h4>
                        <div className="space-y-1">
                          {professional.availability.map((slot, index) => (
                            <div key={index} className="flex items-center text-sm text-gray-600">
                              <Clock className="h-3 w-3 mr-1" />
                              {slot}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Phone className="h-3 w-3 mr-2" />
                          {professional.phone}
                        </div>
                        <div className="flex items-center">
                          <Mail className="h-3 w-3 mr-2" />
                          {professional.email}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Appointment Form */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Appointment Details</h2>
            {selectedProfessional ? (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calendar className="h-5 w-5 mr-2" />
                    Schedule with {selectedProfessional.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleBooking} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date</label>
                        <Input
                          type="date"
                          value={appointmentData.date}
                          onChange={(e) => setAppointmentData({ ...appointmentData, date: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Time</label>
                        <Input
                          type="time"
                          value={appointmentData.time}
                          onChange={(e) => setAppointmentData({ ...appointmentData, time: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Session Type</label>
                      <select
                        className="w-full p-2 border border-gray-300 rounded-md"
                        value={appointmentData.type}
                        onChange={(e) => setAppointmentData({ ...appointmentData, type: e.target.value })}
                      >
                        <option value="video">Video Call</option>
                        <option value="phone">Phone Call</option>
                        <option value="in-person">In-Person (if available)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Urgency Level</label>
                      <select
                        className="w-full p-2 border border-gray-300 rounded-md"
                        value={appointmentData.urgency}
                        onChange={(e) => setAppointmentData({ ...appointmentData, urgency: e.target.value })}
                      >
                        <option value="normal">Normal (within 1 week)</option>
                        <option value="urgent">Urgent (within 2-3 days)</option>
                        <option value="crisis">Crisis (within 24 hours)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Reason for Appointment (Optional)
                      </label>
                      <Textarea
                        value={appointmentData.reason}
                        onChange={(e) => setAppointmentData({ ...appointmentData, reason: e.target.value })}
                        placeholder="Brief description of what you'd like to discuss..."
                        rows={3}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Contact Preference</label>
                      <select
                        className="w-full p-2 border border-gray-300 rounded-md"
                        value={appointmentData.contactPreference}
                        onChange={(e) => setAppointmentData({ ...appointmentData, contactPreference: e.target.value })}
                      >
                        <option value="email">Email</option>
                        <option value="phone">Phone</option>
                        <option value="text">Text Message</option>
                      </select>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-medium text-blue-900 mb-2">Important Notes:</h4>
                      <ul className="text-sm text-blue-800 space-y-1">
                        <li>• All appointments are completely free of charge</li>
                        <li>• You will receive confirmation within 24 hours</li>
                        <li>• All sessions are confidential and secure</li>
                        <li>• You can reschedule or cancel anytime</li>
                      </ul>
                    </div>

                    <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700">
                      Request Appointment
                    </Button>
                  </form>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="p-8 text-center">
                  <User className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Select a Professional</h3>
                  <p className="text-gray-600">Choose a professional from the list to schedule your appointment.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
