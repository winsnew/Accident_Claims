import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "How long does it take to arrive?",
    answer:
      "We aim to arrive within an hour when we receive your breakdown recovery call. Our average response time is typically 45 minutes, depending on your location and traffic conditions.",
  },
  {
    question: "I was involved in an accident - should I still contact you?",
    answer:
      "Yes, absolutely. We can recover accident damaged vehicles and bikes if you have been involved in a road traffic accident in and around London and across the UK. We work with insurance companies and can handle the entire recovery process.",
  },
  {
    question: "Will you come out if I've run out of fuel?",
    answer:
      "Yes, we provide emergency fuel delivery services. If you have run out of fuel, we can bring enough fuel to get you to the nearest petrol station, or we can arrange for a full tank if needed.",
  },
  {
    question: "I've broken down on the motorway without breakdown cover. Can you still help me?",
    answer:
      "Yes, we can help you even if you don't have breakdown cover. We will dispatch a recovery vehicle immediately. Our team is experienced in motorway recoveries and follows all safety protocols.",
  },
  {
    question: "Should I attempt to fix the problem myself?",
    answer:
      "Some basic faults can be fixed, but if you don't feel comfortable or if you're on a busy road, it's safer to leave it to the professionals. Call us for assistance - your safety is our priority.",
  },
  {
    question: "What types of vehicles can you recover?",
    answer:
      "We can recover all types of vehicles including cars, vans, motorcycles, and light commercial vehicles. Our fleet includes specialized equipment for different vehicle types and sizes.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Frequently Asked Questions</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Got questions? We've got answers. Find quick solutions to common queries about our services.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border border-border rounded-lg px-6">
                <AccordionTrigger className="text-left font-semibold hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 text-pretty">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
