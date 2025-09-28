import { Button } from "@/components/ui/button"

export function InsurersSection() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-12">
          <div className="w-24 h-24 mx-auto mb-8 bg-slate-100 rounded-full flex items-center justify-center">
            <span className="text-4xl">🚗</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">
            Breakdown cover driving you round the bend? We'll sort it.
          </h2>

          <Button
            variant="outline"
            size="lg"
            className="border-slate-300 text-slate-600 hover:bg-slate-50 px-8 py-4 text-lg rounded-full mb-16 bg-transparent"
          >
            Report a breakdown for free
          </Button>
        </div>

        <div className="text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">You've got questions.</h3>
        </div>
      </div>
    </section>
  )
}
