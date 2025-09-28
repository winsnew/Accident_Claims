import { Button } from "@/components/ui/button"
import { Phone } from "lucide-react"

export function Header() {
  return (
    <header className="bg-white border-b border-gray-100 py-4">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center">
          <h1 className="text-2xl font-bold text-gray-900">Recovery Breakdown</h1>
        </div>

        <nav className="hidden md:flex items-center space-x-8">
          <a href="#services" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">
            Services
          </a>
          <a href="#help" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">
            Help
          </a>
          <a href="#reviews" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">
            Reviews
          </a>
          <a href="#blog" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">
            Blog
          </a>
        </nav>

        <div className="flex items-center space-x-4">
          <div className="hidden sm:flex items-center space-x-2 text-gray-700">
            <Phone className="w-4 h-4" />
            <span className="font-medium">Call us 0800 123 4567</span>
          </div>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full">
            Request an accident
          </Button>
        </div>
      </div>
    </header>
  )
}
