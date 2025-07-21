import Link from "next/link"
import { Shield, Phone, Mail } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Shield className="h-8 w-8 text-purple-400" />
              <span className="text-xl font-bold">SafeSpace</span>
            </div>
            <p className="text-gray-300 mb-4">
              Connecting survivors with professional support, resources, and healing. You are not alone, and help is
              available.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-purple-400" />
                <span className="text-sm">Crisis Hotline: 1-800-656-HOPE</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-purple-400" />
                <span className="text-sm">support@safespace.org</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/find-help" className="text-gray-300 hover:text-white">
                  Find Help
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-gray-300 hover:text-white">
                  Resources
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/volunteer" className="text-gray-300 hover:text-white">
                  Volunteer
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Emergency</h3>
            <ul className="space-y-2">
              <li>
                <span className="text-gray-300">Call 911</span>
              </li>
              <li>
                <span className="text-gray-300">RAINN: 1-800-656-HOPE</span>
              </li>
              <li>
                <span className="text-gray-300">Crisis Text Line: Text HOME to 741741</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 SafeSpace. All rights reserved. Your privacy and safety are our priority.
          </p>
        </div>
      </div>
    </footer>
  )
}
