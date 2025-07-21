"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin, Clock, MessageCircle, AlertTriangle } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    urgency: "normal",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  const emergencyContacts = [
    {
      name: "National Sexual Assault Hotline",
      phone: "1-800-656-HOPE (4673)",
      description: "24/7 confidential support",
      type: "crisis",
    },
    {
      name: "Crisis Text Line",
      phone: "Text HOME to 741741",
      description: "24/7 text-based crisis support",
      type: "crisis",
    },
    {
      name: "National Suicide Prevention Lifeline",
      phone: "988",
      description: "24/7 suicide prevention support",
      type: "crisis",
    },
  ]

  const professionalContacts = [
    {
      name: "Dr. Sarah Johnson",
      role: "Crisis Counselor",
      phone: "(555) 123-4567",
      email: "sarah.johnson@safehaven.org",
      availability: "Mon-Fri 9AM-6PM",
      specialties: ["Crisis Intervention", "Trauma Therapy"],
    },
    {
      name: "Attorney Maria Rodriguez",
      role: "Legal Advocate",
      phone: "(555) 987-6543",
      email: "maria.rodriguez@safehaven.org",
      availability: "Mon-Fri 8AM-5PM",
      specialties: ["Victim Rights", "Legal Advocacy"],
    },
    {
      name: "Lisa Chen, LCSW",
      role: "Support Coordinator",
      phone: "(555) 456-7890",
      email: "lisa.chen@safehaven.org",
      availability: "24/7 Emergency Response",
      specialties: ["Crisis Support", "Resource Coordination"],
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're here to help. Reach out for immediate support, professional assistance, or general inquiries.
          </p>
        </div>

        {/* Emergency Banner */}
        <Card className="mb-8 border-red-200 bg-red-50">
          <CardContent className="p-6">
            <div className="flex items-center mb-4">
              <AlertTriangle className="h-6 w-6 text-red-600 mr-2" />
              <h2 className="text-xl font-bold text-red-800">Emergency Support</h2>
            </div>
            <p className="text-red-700 mb-4">
              If you're in immediate danger, please call 911. For crisis support, use the resources below:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {emergencyContacts.map((contact, index) => (
                <div key={index} className="bg-white p-4 rounded-lg border border-red-200">
                  <h3 className="font-semibold text-red-800 mb-1">{contact.name}</h3>
                  <p className="text-red-600 font-medium mb-1">{contact.phone}</p>
                  <p className="text-red-600 text-sm">{contact.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageCircle className="h-5 w-5 mr-2" />
                Send Us a Message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name (optional)"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone (optional)</label>
                    <Input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Urgency Level</label>
                    <select
                      className="w-full p-2 border border-gray-300 rounded-md"
                      value={formData.urgency}
                      onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
                    >
                      <option value="normal">Normal</option>
                      <option value="urgent">Urgent</option>
                      <option value="crisis">Crisis</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <Input
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="How can we help you?"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Please describe how we can assist you..."
                    rows={5}
                    required
                  />
                </div>

                <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Professional Contacts */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Professional Contacts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {professionalContacts.map((contact, index) => (
                  <div key={index} className="border-b border-gray-200 pb-4 last:border-b-0">
                    <h3 className="font-semibold text-gray-900">{contact.name}</h3>
                    <p className="text-purple-600 text-sm mb-2">{contact.role}</p>

                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Phone className="h-4 w-4 mr-2" />
                        {contact.phone}
                      </div>
                      <div className="flex items-center">
                        <Mail className="h-4 w-4 mr-2" />
                        {contact.email}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-2" />
                        {contact.availability}
                      </div>
                    </div>

                    <div className="mt-2">
                      <p className="text-sm text-gray-600">
                        <strong>Specialties:</strong> {contact.specialties.join(", ")}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2" />
                  Office Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Main Office</h3>
                    <p className="text-gray-600">
                      123 Support Street
                      <br />
                      Suite 456
                      <br />
                      Healing City, HC 12345
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Office Hours</h3>
                    <p className="text-gray-600">
                      Monday - Friday: 8:00 AM - 6:00 PM
                      <br />
                      Saturday: 10:00 AM - 4:00 PM
                      <br />
                      Sunday: Emergency support only
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">General Contact</h3>
                    <p className="text-gray-600">
                      Phone: (555) 123-SAFE
                      <br />
                      Email: support@safehaven.org
                    </p>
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
