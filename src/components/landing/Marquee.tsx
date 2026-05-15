const phrases = [
  "TRAIN HARD",
  "LIFT HEAVY",
  "STAY HUMBLE",
  "MOVE DAILY",
  "REST WELL",
  "REPEAT",
]

export function Marquee() {
  // duplicate so the loop is seamless
  const items = [...phrases, ...phrases, ...phrases, ...phrases]

  return (
    <section className="section-bold border-y-2 border-foreground overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap py-6">
        {items.map((p, i) => (
          <div key={i} className="flex items-center gap-12 px-8 shrink-0">
            <span className="font-display text-4xl md:text-6xl font-black tracking-tighter uppercase">
              {p}
            </span>
            <span className="h-3 w-3 rounded-full bg-accent shrink-0" />
          </div>
        ))}
      </div>
    </section>
  )
}
