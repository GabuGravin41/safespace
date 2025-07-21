"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, Shield, Settings, MessageCircle, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import GlobalSearch from "@/components/global-search" // Import GlobalSearch
import { useAuth } from "@/lib/auth-context"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAdmin, user, loading, signOut } = useAuth();
  const isLoggedIn = !!user;

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Find Help", href: "/find-help" },
    { name: "Resources", href: "/resources" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Volunteer", href: "/volunteer" },
    { name: "Donate", href: "/donate" },
  ]

  const adminNavigation = [
    { name: "Dashboard", href: "/admin" },
    { name: "Users", href: "/admin/users" },
    { name: "Content", href: "/admin/content" },
    { name: "Professionals", href: "/admin/professionals" },
    { name: "Analytics", href: "/admin/analytics" },
  ]

  return (
    <header className="bg-white shadow-sm border-b">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-purple-600" />
              <span className="text-xl font-bold text-gray-900">SafeSpace</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center">
            {" "}
            {/* Added flex items-center here */}
            <div className="ml-10 flex items-center space-x-6">
              {/* Main navigation links */}
              <div className="flex space-x-4">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-gray-600 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              {/* Protected links */}
              {isLoggedIn && (
                <div className="flex space-x-4">
                  <Link
                    href="/messages"
                    className="text-gray-600 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center"
                  >
                    <MessageCircle className="h-4 w-4 mr-1" />
                    Messages
                  </Link>
                  <Link
                    href="/profile"
                    className="text-gray-600 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center"
                  >
                    <User className="h-4 w-4 mr-1" />
                    Profile
                  </Link>
                </div>
              )}

              {/* Admin dropdown */}
              {isAdmin && (
                <div className="relative group">
                  <button className="text-gray-600 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center">
                    <Settings className="h-4 w-4 mr-1" />
                    Admin
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    {adminNavigation.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Book Appointment always visible */}
              <Button asChild className="bg-purple-600 hover:bg-purple-700 text-white">
                <Link href="/appointments">Book Appointment</Link>
              </Button>

              {/* Auth buttons */}
              {!isLoggedIn && !loading && (
                <div className="flex space-x-2 ml-4">
                  <Button asChild variant="outline">
                    <Link href="/auth/signin">Sign In</Link>
                  </Button>
                  <Button asChild variant="default">
                    <Link href="/auth/signup">Sign Up</Link>
                  </Button>
                </div>
              )}
              {isLoggedIn && !loading && (
                <Button onClick={signOut} variant="outline" className="ml-4">Sign Out</Button>
              )}

              {/* Search bar, visually integrated */}
              <div className="ml-6 w-64">
                <GlobalSearch />
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            {" "}
            {/* Added flex items-center here */}
            <GlobalSearch /> {/* Added GlobalSearch to mobile */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600 hover:text-gray-900 ml-4">
              {" "}
              {/* Added ml-4 for spacing */}
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-600 hover:text-purple-600 block px-3 py-2 rounded-md text-base font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}

              {isLoggedIn && (
                <>
                  <Link
                    href="/messages"
                    className="text-gray-600 hover:text-purple-600 block px-3 py-2 rounded-md text-base font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Messages
                  </Link>
                  <Link
                    href="/profile"
                    className="text-gray-600 hover:text-purple-600 block px-3 py-2 rounded-md text-base font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Profile
                  </Link>
                </>
              )}

              {/* Mobile Admin Navigation */}
              {isAdmin && (
                <>
                  <div className="border-t pt-2 mt-2">
                    <div className="px-3 py-2 text-sm font-medium text-gray-500">Admin</div>
                    {adminNavigation.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="text-gray-600 hover:text-purple-600 block px-3 py-2 rounded-md text-base font-medium"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </>
              )}

              <Button className="w-full mt-2 bg-purple-600 hover:bg-purple-700 text-white">Book Appointment</Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
