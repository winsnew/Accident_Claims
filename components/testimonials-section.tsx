import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex justify-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center">
              <span className="text-2xl">😊</span>
            </div>
            <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center">
              <span className="text-2xl">😊</span>
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-light text-slate-400 mb-2">Join 18,000 happy motorists</h2>
          <h3 className="text-3xl md:text-4xl font-light text-slate-400">we've already rescued.</h3>
        </div>

        <div className="relative mb-12">
          <div className="flex justify-center gap-4 mb-8">
            <div className="w-24 h-24 rounded-lg bg-slate-200 relative overflow-hidden">
              <div className="absolute inset-0 bg-slate-300"></div>
              <div className="absolute bottom-2 left-2 w-6 h-6 bg-white rounded-full"></div>
            </div>
            <div className="w-24 h-24 rounded-lg bg-slate-200 relative overflow-hidden">
              <div className="absolute inset-0 bg-slate-300"></div>
              <div className="absolute bottom-2 left-2 w-6 h-6 bg-white rounded-full"></div>
            </div>
            <div className="w-24 h-24 rounded-lg bg-slate-200 relative overflow-hidden">
              <div className="absolute inset-0 bg-slate-300"></div>
              <div className="absolute bottom-2 left-2 w-6 h-6 bg-white rounded-full"></div>
            </div>
            <div className="w-24 h-24 rounded-lg bg-slate-200 relative overflow-hidden">
              <div className="absolute inset-0 bg-slate-300"></div>
              <div className="absolute bottom-2 left-2 w-6 h-6 bg-white rounded-full"></div>
            </div>
          </div>

          <div className="absolute right-0 top-1/2 -translate-y-1/2 flex gap-2">
            <Button variant="outline" size="icon" className="rounded-full bg-transparent">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full bg-transparent">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Rated Excellent on Trustpilot</h3>
          <p className="text-blue-600 font-semibold mb-8">Meet over 18,000 happy drivers</p>

          <div className="border-t border-slate-200 pt-8">
            <div className="flex justify-between items-center">
              <div className="text-left">
                <div className="text-lg font-semibold text-green-600 border-b-2 border-green-600 inline-block pb-1">
                  Excellent
                </div>
              </div>
              <div className="text-right text-slate-500">Showing our 5-star reviews</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
