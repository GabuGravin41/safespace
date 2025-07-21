"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, User, FileText, Settings, MessageCircle } from "lucide-react" // Import MessageCircle

export default function DashboardPage() {
  const [userType] = useState<"survivor" | "professional" | "volunteer">("survivor") // This would come from auth

  const upcomingAppointments = [
    {
      id: 1,
      professional: "Dr. Sarah Johnson",
      type: "Therapy Session",
      date: "2024-01-20",
      time: "2:00 PM",
      status: "confirmed",
    },
    {
      id: 2,
      professional: "Attorney Maria Rodriguez",
      type: "Legal Consultation",
      date: "2024-01-25",
      time: "10:00 AM",
      status: "pending",
    },
  ]

  const recentArticles = [
    {
      id: 1,
      title: "Understanding Your Rights",
      author: "Legal Team",
      date: "2024-01-15",
      category: "Legal",
    },
    {
      id: 2,
      title: "Healing After Trauma",
      author: "Dr. Johnson",
      date: "2024-01-12",
      category: "Mental Health",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome back!</h1>
          <p className="text-gray-600">Here's what's happening with your SafeSpace account.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button
                    className="h-20 flex flex-col items-center justify-center bg-purple-600 hover:bg-purple-700"
                    onClick={() => (window.location.href = "/appointments")}
                  >
                    <Calendar className="h-6 w-6 mb-1" />
                    <span className="text-sm">Book Appointment</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex flex-col items-center justify-center bg-transparent"
                    onClick={() => (window.location.href = "/resources")}
                  >
                    <FileText className="h-6 w-6 mb-1" />
                    <span className="text-sm">Browse Resources</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex flex-col items-center justify-center bg-transparent"
                    onClick={() => (window.location.href = "/messages/")}
                  >
                     {/* Link to messages page */}
                    <MessageCircle className="h-6 w-6 mb-1" />
                    <span className="text-sm">My Messages</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex flex-col items-center justify-center bg-transparent"
                    onClick={() => (window.location.href = "/profile/")}
                  >
                    <Settings className="h-6 w-6 mb-1" />
                    <span className="text-sm">Settings</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Appointments */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  Upcoming Appointments
                </CardTitle>
              </CardHeader>
              <CardContent>
                {upcomingAppointments.length > 0 ? (
                  <div className="space-y-4">
                    {upcomingAppointments.map((appointment) => (
                      <div key={appointment.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <h3 className="font-medium text-gray-900">{appointment.type}</h3>
                          <p className="text-sm text-gray-600">with {appointment.professional}</p>
                          <div className="flex items-center mt-1 text-sm text-gray-500">
                            <Calendar className="h-4 w-4 mr-1" />
                            {appointment.date}
                            <Clock className="h-4 w-4 ml-3 mr-1" />
                            {appointment.time}
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge
                            variant={appointment.status === "confirmed" ? "default" : "secondary"}
                            className={appointment.status === "confirmed" ? "bg-green-600" : ""}
                          >
                            {appointment.status}
                          </Badge>
                          <Button size="sm" variant="outline" className="bg-transparent">
                            Reschedule
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No upcoming appointments</p>
                    <Button
                      className="mt-4 bg-purple-600 hover:bg-purple-700"
                      onClick={() => (window.location.href = "/appointments")}
                    >
                      Schedule Appointment
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recent Articles */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Recommended Reading
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentArticles.map((article) => (
                    <div key={article.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <h3 className="font-medium text-gray-900">{article.title}</h3>
                        <p className="text-sm text-gray-600">by {article.author}</p>
                        <div className="flex items-center mt-1">
                          <Badge variant="outline" className="text-xs">
                            {article.category}
                          </Badge>
                          <span className="text-xs text-gray-500 ml-2">{article.date}</span>
                        </div>
                      </div>
                      <Button size="sm" variant="outline" className="bg-transparent">
                        Read
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  Profile
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-medium text-gray-900">Anonymous User</h3>
                  <Badge variant="secondary" className="mt-1 capitalize">
                    {userType}
                  </Badge>
                  <Button variant="outline" size="sm" className="mt-3 w-full bg-transparent" onClick={() => (window.location.href = "/profile")}>
                    Edit Profile
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Support Resources */}
            <Card>
              <CardHeader>
                <CardTitle>Need Immediate Help?</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-red-50 rounded-lg">
                    <h4 className="font-medium text-red-900 mb-1">Crisis Hotline</h4>
                    <p className="text-sm text-red-800">1-800-656-HOPE</p>
                    <p className="text-xs text-red-700">Available 24/7</p>
                  </div>
                  <Button
                    className="w-full bg-purple-600 hover:bg-purple-700"
                    onClick={() => {
                      alert("Crisis chat activated! A counselor will be with you shortly.")
                    }}
                  >
                    Start Crisis Chat
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    Browse Resources
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    <span>Appointment confirmed</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <span>Read "Understanding Your Rights"</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                    <span>Profile updated</span>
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
