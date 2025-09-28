import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Truck, Wrench, Car, Recycle, Zap, Settings, FileCheck, Cog } from "lucide-react"

const services = [
  {
    icon: Truck,
    title: "Vehicle Transportation",
    description:
      "High-spec recovery trucks with hydraulic tilt and lift flatbeds for speedy and safe vehicle recovery.",
    features: ["24/7 Availability", "Hydraulic Equipment", "All Vehicle Types"],
  },
  {
    icon: Car,
    title: "Pick & Drop Service",
    description: "Tailored pick-up and drop-off services for MOT, servicing, and fleet vehicle management.",
    features: ["Competitive Prices", "Fleet Services", "Scheduled Pickups"],
  },
  {
    icon: Settings,
    title: "Dealership & Trade",
    description:
      "Comprehensive location-to-location services with signed handover for dealerships and trade customers.",
    features: ["Professional Handover", "Trade Accounts", "Bulk Services"],
  },
  {
    icon: Recycle,
    title: "Scrap Car Disposal",
    description: "Environmentally friendly disposal for vehicles that have reached the end of their life cycle.",
    features: ["Eco-Friendly", "DVLA Notification", "Certificate Provided"],
  },
  {
    icon: Wrench,
    title: "Vehicle Body Work",
    description: "Fully equipped workshops servicing a wide variety of vehicles to manufacturer standards.",
    features: ["Manufacturer Standards", "Quality Guarantee", "Insurance Work"],
  },
  {
    icon: Cog,
    title: "Car Service",
    description: "Specialist car mechanic team providing expert servicing for a wide range of vehicles.",
    features: ["Qualified Mechanics", "All Makes & Models", "Service History"],
  },
  {
    icon: FileCheck,
    title: "MOT Testing",
    description: "Comprehensive MOT package with convenient pick-up and drop-off options in London.",
    features: ["Authorized Center", "Pick-up Service", "Retest Available"],
  },
  {
    icon: Zap,
    title: "Vehicle Electrician",
    description: "Qualified vehicle electricians dedicated to resolving any electrical faults in your vehicle.",
    features: ["Diagnostic Equipment", "All Electrical Issues", "Modern Vehicles"],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Complete Vehicle Recovery & Repair Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            From emergency breakdown recovery to comprehensive vehicle maintenance, we're your one-stop solution for all
            automotive needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/50"
            >
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                <CardDescription className="text-sm text-pretty">{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mr-2"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
