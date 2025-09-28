import { Check, X } from "lucide-react"

export function ComparisonSection() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">We know a shortcut</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Whether you've had a breakdown, accident or need recovery, we're here to make things easier after any
            incident. Because unlike your insurer, your wellbeing is our number one concern. Not the amount we're about
            to shell out on helping you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* The New Way */}
          <div>
            <div className="text-sm font-semibold text-slate-500 mb-4 uppercase tracking-wide">THE NEW WAY</div>
            <h3 className="text-2xl font-bold text-slate-900 mb-8">Call Recovery Breakdown</h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <p className="text-slate-700">Speak to an actual person in under 3 minutes</p>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <p className="text-slate-700">Only deal with your personal Recovery Manager</p>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <p className="text-slate-700">
                  Ourselves and our amazing partners handle everything for you, no questions asked
                </p>
              </div>
            </div>
          </div>

          {/* The Old Way */}
          <div>
            <div className="text-sm font-semibold text-slate-500 mb-4 uppercase tracking-wide">THE OLD WAY</div>
            <h3 className="text-2xl font-bold text-slate-900 mb-8">Call your breakdown cover</h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <X className="w-4 h-4 text-white" />
                </div>
                <p className="text-slate-700">Spend 30 minutes trying to reach the right department</p>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <X className="w-4 h-4 text-white" />
                </div>
                <p className="text-slate-700">Explain your details to every Tom, Dick and Harry</p>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <X className="w-4 h-4 text-white" />
                </div>
                <p className="text-slate-700">Deal with everything on your own</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
