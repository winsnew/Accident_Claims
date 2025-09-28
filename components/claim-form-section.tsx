import { Button } from "@/components/ui/button"

export function ClaimFormSection() {
  return (
    <section className="py-20 px-4 bg-slate-50">
      <div className="max-w-2xl mx-auto text-center">
        <div className="bg-white rounded-3xl p-12 shadow-lg mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Start your free recovery</h2>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            Let us know what's happened and we'll get straight on it. No hassle. No speed bumps. No charge.
          </p>

          <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 text-lg rounded-full">
            Report a breakdown
          </Button>
        </div>

        <p className="text-xl text-slate-400 font-light">You're not the first, and you definitely won't be the last.</p>

        <div className="flex justify-center gap-4 mt-8">
          <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center">
            <span className="text-2xl">😊</span>
          </div>
          <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center">
            <span className="text-2xl">😊</span>
          </div>
        </div>
      </div>
    </section>
  )
}
