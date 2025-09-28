import { Phone, Mail, MapPin, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">RB</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">Recovery Breakdown</h3>
                <p className="text-xs opacity-80">UK Vehicle Recovery</p>
              </div>
            </div>
            <p className="text-sm opacity-80 text-pretty">
              Professional 24/7 vehicle recovery and towing services across the UK. Your trusted partner for all
              automotive emergencies and transport needs.
            </p>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Our Services</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>Vehicle Recovery</li>
              <li>Emergency Towing</li>
              <li>MOT Testing</li>
              <li>Vehicle Servicing</li>
              <li>Body Work Repairs</li>
              <li>Scrap Car Disposal</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Contact Us</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-primary" />
                <span>0800 123 4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-primary" />
                <span>info@recoverybreakdown.uk</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-primary" />
                <span>London, UK</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-4 h-4 text-primary" />
                <span>24/7 Emergency Service</span>
              </div>
            </div>
          </div>

          {/* Emergency */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Emergency?</h4>
            <div className="bg-primary/10 rounded-lg p-4 border border-primary/20">
              <p className="text-sm mb-3 opacity-90">Need immediate assistance?</p>
              <a
                href="tel:+448001234567"
                className="inline-flex items-center space-x-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border/20 mt-12 pt-8 text-center">
          <p className="text-sm opacity-60">
            © 2024 Recovery Breakdown UK. All rights reserved. | Licensed & Insured Vehicle Recovery Services
          </p>
        </div>
      </div>
    </footer>
  )
}
