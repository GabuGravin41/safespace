"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Users, Calendar, FileText, Heart, Download, BarChart3, PieChart, Activity } from "lucide-react"

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("30d")
  const [selectedMetric, setSelectedMetric] = useState("users")

  const metrics = {
    users: {
      total: 2847,
      growth: 12.5,
      newThisMonth: 156,
      activeUsers: 1234,
    },
    appointments: {
      total: 1456,
      growth: 8.3,
      thisMonth: 89,
      completed: 1234,
    },
    articles: {
      total: 234,
      growth: 15.2,
      thisMonth: 12,
      views: 45678,
    },
    professionals: {
      total: 89,
      growth: 5.6,
      newThisMonth: 3,
      active: 76,
    },
  }

  const userGrowthData = [
    { month: "Jan", users: 1200, professionals: 45 },
    { month: "Feb", users: 1450, professionals: 52 },
    { month: "Mar", users: 1680, professionals: 58 },
    { month: "Apr", users: 1920, professionals: 65 },
    { month: "May", users: 2150, professionals: 72 },
    { month: "Jun", users: 2380, professionals: 78 },
    { month: "Jul", users: 2620, professionals: 83 },
    { month: "Aug", users: 2847, professionals: 89 },
  ]

  const topArticles = [
    { title: "Understanding Your Legal Rights", views: 2340, category: "Legal" },
    { title: "Healing After Trauma", views: 1890, category: "Mental Health" },
    { title: "Supporting a Loved One", views: 1567, category: "Support" },
    { title: "Crisis Resources Guide", views: 1234, category: "Resources" },
    { title: "Recovery Journey Stories", views: 987, category: "Personal Stories" },
  ]

  const userDemographics = [
    { type: "Survivors", count: 2234, percentage: 78.5 },
    { type: "Professionals", count: 89, percentage: 3.1 },
    { type: "Volunteers", count: 456, percentage: 16.0 },
    { type: "Advocates", count: 68, percentage: 2.4 },
  ]

  const appointmentStats = [
    { status: "Completed", count: 1234, color: "bg-green-500" },
    { status: "Scheduled", count: 156, color: "bg-blue-500" },
    { status: "Cancelled", count: 45, color: "bg-red-500" },
    { status: "No Show", count: 21, color: "bg-gray-500" },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Analytics & Reports</h1>
              <p className="text-gray-600">Monitor platform performance and user engagement</p>
            </div>
            <div className="flex items-center space-x-4">
              <select
                className="p-2 border border-gray-300 rounded-md"
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setSelectedMetric("users")}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Users</p>
                  <p className="text-2xl font-bold text-gray-900">{metrics.users.total.toLocaleString()}</p>
                  <div className="flex items-center mt-1">
                    <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                    <span className="text-sm text-green-600">+{metrics.users.growth}%</span>
                  </div>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => setSelectedMetric("appointments")}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Appointments</p>
                  <p className="text-2xl font-bold text-gray-900">{metrics.appointments.total.toLocaleString()}</p>
                  <div className="flex items-center mt-1">
                    <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                    <span className="text-sm text-green-600">+{metrics.appointments.growth}%</span>
                  </div>
                </div>
                <Calendar className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => setSelectedMetric("articles")}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Articles</p>
                  <p className="text-2xl font-bold text-gray-900">{metrics.articles.total}</p>
                  <div className="flex items-center mt-1">
                    <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                    <span className="text-sm text-green-600">+{metrics.articles.growth}%</span>
                  </div>
                </div>
                <FileText className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => setSelectedMetric("professionals")}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Professionals</p>
                  <p className="text-2xl font-bold text-gray-900">{metrics.professionals.total}</p>
                  <div className="flex items-center mt-1">
                    <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                    <span className="text-sm text-green-600">+{metrics.professionals.growth}%</span>
                  </div>
                </div>
                <Heart className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Charts */}
          <div className="lg:col-span-2 space-y-6">
            {/* Growth Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  User Growth Over Time
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-end justify-between space-x-2">
                  {userGrowthData.map((data, index) => (
                    <div key={index} className="flex flex-col items-center flex-1">
                      <div className="w-full bg-gray-200 rounded-t relative" style={{ height: "200px" }}>
                        <div
                          className="bg-blue-600 rounded-t absolute bottom-0 w-full"
                          style={{ height: `${(data.users / 3000) * 200}px` }}
                        ></div>
                        <div
                          className="bg-purple-600 rounded-t absolute bottom-0 w-full opacity-70"
                          style={{ height: `${(data.professionals / 100) * 200}px` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-600 mt-2">{data.month}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-center space-x-6 mt-4">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-blue-600 rounded mr-2"></div>
                    <span className="text-sm text-gray-600">Users</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-purple-600 rounded mr-2"></div>
                    <span className="text-sm text-gray-600">Professionals</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Top Articles */}
            <Card>
              <CardHeader>
                <CardTitle>Top Performing Articles</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topArticles.map((article, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{article.title}</h4>
                        <Badge variant="outline" className="text-xs mt-1">
                          {article.category}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-gray-900">{article.views.toLocaleString()}</div>
                        <div className="text-xs text-gray-600">views</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Appointment Statistics */}
            <Card>
              <CardHeader>
                <CardTitle>Appointment Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {appointmentStats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <div
                        className={`w-16 h-16 ${stat.color} rounded-full mx-auto mb-2 flex items-center justify-center`}
                      >
                        <span className="text-white font-bold">{stat.count}</span>
                      </div>
                      <div className="text-sm font-medium text-gray-900">{stat.status}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* User Demographics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <PieChart className="h-5 w-5 mr-2" />
                  User Demographics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {userDemographics.map((demo, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div
                          className={`w-3 h-3 rounded-full mr-3 ${
                            index === 0
                              ? "bg-blue-500"
                              : index === 1
                                ? "bg-purple-500"
                                : index === 2
                                  ? "bg-green-500"
                                  : "bg-yellow-500"
                          }`}
                        ></div>
                        <span className="text-sm text-gray-600">{demo.type}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-gray-900">{demo.count}</div>
                        <div className="text-xs text-gray-500">{demo.percentage}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Real-time Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Activity className="h-5 w-5 mr-2" />
                  Real-time Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Active Users</span>
                    <span className="font-medium text-green-600">234</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Live Chat Sessions</span>
                    <span className="font-medium text-blue-600">12</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Appointments Today</span>
                    <span className="font-medium text-purple-600">23</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">New Registrations</span>
                    <span className="font-medium text-orange-600">8</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Reports */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Reports</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Download className="h-4 w-4 mr-2" />
                    User Activity Report
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Download className="h-4 w-4 mr-2" />
                    Professional Performance
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Download className="h-4 w-4 mr-2" />
                    Content Engagement
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Download className="h-4 w-4 mr-2" />
                    Crisis Response Times
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* System Health */}
            <Card>
              <CardHeader>
                <CardTitle>System Health</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Server Uptime</span>
                    <Badge className="bg-green-100 text-green-800">99.9%</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Response Time</span>
                    <span className="text-sm font-medium">245ms</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Error Rate</span>
                    <span className="text-sm font-medium text-green-600">0.02%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Database Health</span>
                    <Badge className="bg-green-100 text-green-800">Healthy</Badge>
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
