import Image from "next/image"

export function IllustrationSection() {
  return (
    <section className="py-20 px-4 bg-slate-50">
      <div className="max-w-4xl mx-auto text-center">
        <div className="bg-white rounded-3xl p-8 shadow-lg mb-12">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Claimsline_page-0004.jpg-9HKDg5ojVc4g1qbnUHn5ei7XXI5DJx.jpeg"
            alt="Recovery Breakdown illustration with tow trucks and vehicles"
            width={800}
            height={400}
            className="w-full h-auto rounded-2xl"
          />
        </div>

        <div className="text-center">
          <p className="text-lg text-slate-600 mb-8">As featured in</p>
          <div className="flex items-center justify-center gap-8 md:gap-12 flex-wrap opacity-60">
            <div className="text-2xl font-bold text-slate-800">Daily Mail</div>
            <div className="text-2xl font-bold text-slate-800">The Guardian</div>
            <div className="text-2xl font-bold text-slate-800">THE TIMES</div>
            <div className="text-2xl font-bold text-slate-800">THE SUNDAY TIMES</div>
          </div>
        </div>
      </div>
    </section>
  )
}
