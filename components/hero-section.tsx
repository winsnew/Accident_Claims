import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="bg-white pt-20 pb-16">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
              The only number to call for vehicle <span className="text-orange-500">breakdown</span>
            </h1>

            <p className="text-xl text-slate-600 leading-relaxed">
              Not your insurer. Definitely not your mate. Call Recovery Breakdown and save your time, money and sanity
              with our completely <span className="font-semibold text-orange-500">free recovery service</span>.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 text-lg rounded-full">
                Report a breakdown
              </Button>
              <Button
                variant="outline"
                className="border-slate-300 text-slate-700 hover:bg-slate-50 px-8 py-4 text-lg rounded-full bg-transparent"
              >
                ▶ How it works
              </Button>
            </div>

            <div className="pt-6">
              <p className="text-sm text-slate-600 mb-3">
                Skip your excess payments • Keep your no claims safe • Get a same day replacement vehicle • Save £537*
                on average • All at no cost to you
              </p>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="relative">
            <div className="bg-gradient-to-br from-yellow-300 via-lime-400 to-green-400 rounded-3xl p-8 relative overflow-hidden">
              <img
                src="/orange-tow-truck-illustration-on-bright-background.jpg"
                alt="Recovery truck illustration"
                className="w-full h-auto relative z-10"
              />
              <div className="absolute top-4 right-4 w-16 h-16 bg-white/20 rounded-full"></div>
              <div className="absolute bottom-8 left-8 w-8 h-8 bg-white/30 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
