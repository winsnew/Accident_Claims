import { Shield, Wrench, MapPin } from "lucide-react"

const benefits = [
  {
    icon: Shield,
    title: "Skip the excess",
    description:
      "If you're not at fault, you don't charge an excess. Meaning a road traffic accident doesn't cost you a penny. Even if you are at fault, you could still save money.",
  },
  {
    icon: Shield,
    title: "Protect your no claims",
    description:
      "Your insurer can't make your car and claims if you're not at fault. But did you know they can still affect your no claims discount?",
  },
  {
    icon: Wrench,
    title: "Fix your motor",
    description:
      "Our vehicle will be collected and delivered to our approved Motor Accident Repair Centre. They'll sort out everything, ensuring your peace of mind.",
  },
  {
    icon: MapPin,
    title: "And get back on the road",
    description:
      "We'll pay £300 towards your car hire if you're not at fault. You can also get a courtesy car if you're not at fault. We do ask for a small deposit of £100. In order for us to reclaim £300 you must be completely not at fault.",
  },
]

export function BenefitsSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Cover yourself in glory</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <benefit.icon className="w-6 h-6 text-orange-500" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{benefit.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Trust badge */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center bg-blue-50 rounded-full px-6 py-3">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3">
              <span className="text-white font-bold text-sm">£150</span>
            </div>
            <span className="text-blue-700 font-medium">Average saving per claim</span>
          </div>
        </div>
      </div>
    </section>
  )
}
