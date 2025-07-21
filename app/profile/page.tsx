"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, Lock, Save, Edit } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function UserProfilePage() {
  // Mock user data - in a real app, this would come from an authenticated API
  const [userData, setUserData] = useState({
    firstName: "Jane",
    lastName: "Doe",
    email: "jane.doe@example.com",
    phone: "254712345678",
    userType: "survivor", // 'survivor' | 'professional' | 'volunteer' | 'admin'
    bio: "Passionate about mental health advocacy and supporting fellow survivors.",
    specialties: ["Anxiety", "PTSD", "Support Groups"], // Only for professionals/volunteers
    licenseNumber: "PSY12345", // Only for professionals
    profileImage: "/placeholder.svg?height=150&width=150",
  })

  const [isEditing, setIsEditing] = useState(false)
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  })

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setUserData({ ...userData, [e.target.id]: e.target.value })
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswordForm({ ...passwordForm, [e.target.id]: e.target.value })
  }

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Saving profile:", userData)
    // In a real app, send data to API
    alert("Profile updated successfully!")
    setIsEditing(false)
  }

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault()
    if (passwordForm.newPassword !== passwordForm.confirmNewPassword) {
      alert("New passwords do not match!")
      return
    }
    console.log("Changing password:", passwordForm)
    // In a real app, send data to API
    alert("Password changed successfully!")
    setPasswordForm({ currentPassword: "", newPassword: "", confirmNewPassword: "" })
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">My Profile</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Manage your personal information and account settings.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Overview */}
          <Card className="lg:col-span-1">
            <CardContent className="p-6 text-center">
              <img
                src={userData.profileImage || "/placeholder.svg"}
                alt="Profile"
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h2 className="text-2xl font-bold text-gray-900">
                {userData.firstName} {userData.lastName}
              </h2>
              <Badge variant="secondary" className="mt-2 capitalize">
                {userData.userType}
              </Badge>

              <div className="mt-6 space-y-2 text-sm text-gray-600">
                <div className="flex items-center justify-center">
                  <Mail className="h-4 w-4 mr-2" />
                  {userData.email}
                </div>
                <div className="flex items-center justify-center">
                  <Phone className="h-4 w-4 mr-2" />
                  {userData.phone}
                </div>
              </div>

              <Button
                className="mt-6 w-full bg-purple-600 hover:bg-purple-700"
                onClick={() => setIsEditing(!isEditing)}
              >
                <Edit className="h-4 w-4 mr-2" />
                {isEditing ? "Cancel Edit" : "Edit Profile"}
              </Button>
            </CardContent>
          </Card>

          {/* Profile Edit Form / Password Change */}
          <div className="lg:col-span-2 space-y-6">
            {isEditing ? (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Edit className="h-5 w-5 mr-2" />
                    Edit Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSaveProfile} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" value={userData.firstName} onChange={handleProfileChange} required />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" value={userData.lastName} onChange={handleProfileChange} required />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" value={userData.email} onChange={handleProfileChange} required />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" type="tel" value={userData.phone} onChange={handleProfileChange} />
                    </div>
                    <div>
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea id="bio" value={userData.bio} onChange={handleProfileChange} rows={4} />
                    </div>
                    {/* Conditional fields for professionals/volunteers */}
                    {(userData.userType === "professional" || userData.userType === "volunteer") && (
                      <>
                        <div>
                          <Label htmlFor="specialties">Specialties / Areas of Interest</Label>
                          <Input
                            id="specialties"
                            value={userData.specialties.join(", ")}
                            onChange={(e) =>
                              setUserData({ ...userData, specialties: e.target.value.split(",").map((s) => s.trim()) })
                            }
                            placeholder="Comma-separated values"
                          />
                        </div>
                        {userData.userType === "professional" && (
                          <div>
                            <Label htmlFor="licenseNumber">License Number</Label>
                            <Input id="licenseNumber" value={userData.licenseNumber} onChange={handleProfileChange} />
                          </div>
                        )}
                      </>
                    )}
                    <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700">
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </Button>
                  </form>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Lock className="h-5 w-5 mr-2" />
                    Change Password
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleChangePassword} className="space-y-4">
                    <div>
                      <Label htmlFor="currentPassword">Current Password</Label>
                      <Input
                        id="currentPassword"
                        type="password"
                        value={passwordForm.currentPassword}
                        onChange={handlePasswordChange}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="newPassword">New Password</Label>
                      <Input
                        id="newPassword"
                        type="password"
                        value={passwordForm.newPassword}
                        onChange={handlePasswordChange}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="confirmNewPassword">Confirm New Password</Label>
                      <Input
                        id="confirmNewPassword"
                        type="password"
                        value={passwordForm.confirmNewPassword}
                        onChange={handlePasswordChange}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700">
                      <Lock className="h-4 w-4 mr-2" />
                      Change Password
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
