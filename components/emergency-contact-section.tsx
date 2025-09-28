import { Button } from "@/components/ui/button"
import { Phone, Clock, MapPin } from "lucide-react"

export function EmergencyContactSection() {
  return (
    <section id="contact" className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Need Emergency Recovery?</h2>
          <p className="text-xl mb-8 opacity-90 text-pretty max-w-2xl mx-auto">
            Don't wait when you're stranded. Our emergency response team is ready 24/7 to get you back on the road
            safely and quickly.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
              <Phone className="w-5 h-5 mr-2" />
              Call: 0800 123 4567
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-primary bg-transparent"
            >
              Request Callback
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="flex flex-col items-center space-y-3">
              <Clock className="w-12 h-12 text-accent" />
              <h3 className="text-xl font-semibold">24/7 Availability</h3>
              <p className="text-sm opacity-90 text-center">Round-the-clock emergency response, 365 days a year</p>
            </div>
            <div className="flex flex-col items-center space-y-3">
              <MapPin className="w-12 h-12 text-accent" />
              <h3 className="text-xl font-semibold">UK-Wide Coverage</h3>
              <p className="text-sm opacity-90 text-center">
                Serving all major cities and motorways across the United Kingdom
              </p>
            </div>
            <div className="flex flex-col items-center space-y-3">
              <Phone className="w-12 h-12 text-accent" />
              <h3 className="text-xl font-semibold">Instant Dispatch</h3>
              <p className="text-sm opacity-90 text-center">
                Immediate response with GPS tracking for fastest arrival times
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
