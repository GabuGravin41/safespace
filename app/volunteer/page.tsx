"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle } from "lucide-react"

export default function VolunteerPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    profession: "",
    licenseNumber: "",
    yearsExperience: "",
    specialties: "",
    availability: "",
    motivation: "",
    references: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Volunteer application submitted:", formData)
  }

  const volunteerTypes = [
    {
      type: "professional",
      title: "Professional Volunteer",
      description: "Licensed professionals providing direct support services",
      requirements: [
        "Valid professional license",
        "Minimum 2 years experience",
        "Background check clearance",
        "Trauma-informed care training",
      ],
      benefits: [
        "Provide direct therapy/legal support",
        "Listed in professional directory",
        "Continuing education opportunities",
        "Professional development",
      ],
    },
    {
      type: "general",
      title: "General Volunteer",
      description: "Community members supporting our mission in various ways",
      requirements: [
        "Passion for helping survivors",
        "Commitment to confidentiality",
        "Basic background check",
        "Orientation training",
      ],
      benefits: [
        "Write articles and blog posts",
        "Help with outreach and events",
        "Administrative support",
        "Community building activities",
      ],
    },
  ]

  const [volunteerType, setVolunteerType] = useState<"professional" | "general">("general")

  const requirements = [
    "Valid professional license in your field",
    "Minimum 2 years of professional experience",
    "Completion of trauma-informed care training",
    "Background check clearance",
    "Commitment to confidentiality and ethical standards",
    "Availability for at least 4 hours per month",
  ]

  const process = [
    {
      step: 1,
      title: "Submit Application",
      description: "Complete the volunteer application form with your professional details.",
    },
    {
      step: 2,
      title: "Background Check",
      description: "We'll conduct a thorough background check and verify your credentials.",
    },
    {
      step: 3,
      title: "Training Program",
      description: "Complete our specialized training in trauma-informed care and platform usage.",
    },
    {
      step: 4,
      title: "Start Helping",
      description: "Begin connecting with survivors and providing professional support.",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Volunteer as a Professional</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join our network of dedicated professionals providing free support to survivors of sexual assault.
          </p>
        </div>

        {/* Benefits Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Why Volunteer With Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/*{benefits.map((benefit, index) => (*/}
            {/*  <Card key={index} className="text-center hover:shadow-lg transition-shadow">*/}
            {/*    <CardContent className="p-6">*/}
            {/*      <benefit.icon className="h-12 w-12 text-purple-600 mx-auto mb-4" />*/}
            {/*      <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>*/}
            {/*      <p className="text-gray-600">{benefit.description}</p>*/}
            {/*    </CardContent>*/}
            {/*  </Card>*/}
            {/*))}*/}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Application Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Volunteer Application</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Volunteer Type *</label>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      {volunteerTypes.map((type) => (
                        <Card
                          key={type.type}
                          className={`cursor-pointer transition-all ${
                            volunteerType === type.type ? "ring-2 ring-purple-600 bg-purple-50" : "hover:shadow-md"
                          }`}
                          onClick={() => setVolunteerType(type.type as "professional" | "general")}
                        >
                          <CardContent className="p-4">
                            <h3 className="font-semibold text-gray-900 mb-2">{type.title}</h3>
                            <p className="text-sm text-gray-600 mb-3">{type.description}</p>
                            <div className="space-y-1">
                              <h4 className="text-xs font-medium text-gray-700">Key Activities:</h4>
                              {type.benefits.slice(0, 2).map((benefit, index) => (
                                <div key={index} className="text-xs text-gray-600">
                                  • {benefit}
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                      <Input
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                      <Input
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                      <Input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  {volunteerType === "professional" && (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Profession *</label>
                          <select
                            className="w-full p-2 border border-gray-300 rounded-md"
                            value={formData.profession}
                            onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                            required
                          >
                            <option value="">Select your profession</option>
                            <option value="therapist">Licensed Therapist</option>
                            <option value="counselor">Licensed Counselor</option>
                            <option value="lawyer">Attorney</option>
                            <option value="social-worker">Social Worker</option>
                            <option value="psychiatrist">Psychiatrist</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">License Number *</label>
                          <Input
                            value={formData.licenseNumber}
                            onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Years of Experience *</label>
                        <Input
                          type="number"
                          value={formData.yearsExperience}
                          onChange={(e) => setFormData({ ...formData, yearsExperience: e.target.value })}
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Specialties & Areas of Expertise *
                        </label>
                        <Textarea
                          value={formData.specialties}
                          onChange={(e) => setFormData({ ...formData, specialties: e.target.value })}
                          placeholder="e.g., Trauma therapy, PTSD, Sexual assault cases, Crisis intervention..."
                          rows={3}
                          required
                        />
                      </div>
                    </>
                  )}

                  {volunteerType === "general" && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Areas of Interest *</label>
                      <Textarea
                        value={formData.specialties}
                        onChange={(e) => setFormData({ ...formData, specialties: e.target.value })}
                        placeholder="e.g., Writing articles, event planning, social media, administrative support, outreach..."
                        rows={3}
                        required
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Availability *</label>
                    <Textarea
                      value={formData.availability}
                      onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                      placeholder="Please describe your availability (days, times, frequency)..."
                      rows={3}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Why do you want to volunteer? *
                    </label>
                    <Textarea
                      value={formData.motivation}
                      onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                      placeholder="Tell us about your motivation to help survivors..."
                      rows={4}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Professional References</label>
                    <Textarea
                      value={formData.references}
                      onChange={(e) => setFormData({ ...formData, references: e.target.value })}
                      placeholder="Please provide 2-3 professional references with contact information..."
                      rows={3}
                    />
                  </div>

                  <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-lg py-3">
                    Submit Application
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Information */}
          <div className="space-y-6">
            {/* Requirements */}
            <Card>
              <CardHeader>
                <CardTitle>Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {requirements.map((requirement, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-600">{requirement}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Process */}
            <Card>
              <CardHeader>
                <CardTitle>Application Process</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {process.map((step, index) => (
                    <div key={index} className="flex">
                      <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                        {step.step}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{step.title}</h3>
                        <p className="text-sm text-gray-600">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Contact */}
            <Card>
              <CardHeader>
                <CardTitle>Questions?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Have questions about volunteering? We're here to help.</p>
                <div className="space-y-2 text-sm">
                  <p>
                    <strong>Email:</strong> volunteer@safehaven.org
                  </p>
                  <p>
                    <strong>Phone:</strong> (555) 123-HELP
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
