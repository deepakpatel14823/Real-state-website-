import React, { useEffect, useState, useRef } from "react"

function ScrollFadeIn({ children, delay = 0, className = "" }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [delay])

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  )
}

function TypingText({ text, delay = 0 }) {
  const [displayed, setDisplayed] = useState("")
  const [started, setStarted] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setTimeout(() => setStarted(true), delay)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [delay, started])

  useEffect(() => {
    if (!started) return
    let i = 0
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1))
      i++
      if (i >= text.length) clearInterval(interval)
    }, 35)
    return () => clearInterval(interval)
  }, [started, text])

  return (
    <span ref={ref}>
      {displayed}
      {started && displayed.length < text.length && (
        <span className="inline-block h-5 w-0.5 animate-pulse bg-[#00AEEF] ml-0.5" />
      )}
    </span>
  )
}

const cards = [
  {
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=144&h=144&fit=crop&crop=face",
    alt: "Web developer with laptop",
    accentColor: "#00AEEF",
    category: "FOR WEB DEVELOPERS",
    title: "Empower Your Web Development",
    tags: ["Elementor Based", "Customizable Templates", "Top-notch Support"],
  },
  {
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=144&h=144&fit=crop&crop=face",
    alt: "Real estate professional with phone",
    accentColor: "#5EB95E",
    category: "FOR REAL ESTATE BUSINESS",
    title: "Transform Your Real Estate Business",
    tags: ["Tailored Solutions", "CRM & Leads Generation", "Professional Templates"],
  },
  {
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=144&h=144&fit=crop&crop=face",
    alt: "Real estate agent in blazer",
    accentColor: "#4F46E5",
    category: "FOR AGENTS AND BROKERS",
    title: "Streamline Your Property Portfolio",
    tags: ["Automated MLS Updates", "User-Friendly Platform", "Mobile & Connected"],
  },
]

function AnimatedTag({ label, color, delay }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [delay])

  return (
    <span
      ref={ref}
      className={`inline-flex items-center rounded-full border-2 px-4 py-1.5 text-xs font-semibold transition-all duration-500 cursor-default ${
        visible ? "scale-100 opacity-100" : "scale-90 opacity-0"
      }`}
      style={{
        borderColor: color,
        color: color,
        background: visible ? color + "08" : "transparent",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget
        el.style.backgroundColor = color
        el.style.color = "#ffffff"
        el.style.transform = "scale(1.05)"
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget
        el.style.backgroundColor = color + "08"
        el.style.color = color
        el.style.transform = "scale(1)"
      }}
    >
      {label}
    </span>
  )
}

function PulsingRing({ color }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div
        className="h-48 w-48 rounded-full animate-ping md:h-56 md:w-56"
        style={{
          backgroundColor: color,
          animationDuration: "3s",
          opacity: 0.12,
        }}
      />
    </div>
  )
}

export default function AudienceSection() {
  const [activeCard, setActiveCard] = useState(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCard((prev) => {
        if (prev === null || prev >= 2) return 0
        return prev + 1
      })
    }, 3500)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative overflow-hidden bg-[#F5F7FA] py-20 lg:py-28">
      <div className="pointer-events-none absolute -right-16 -top-16 h-[350px] w-[350px] rounded-full bg-[#5EB95E]/5" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-[300px] w-[300px] rounded-full bg-[#00AEEF]/5" />
      <div className="pointer-events-none absolute right-1/4 bottom-10 h-[200px] w-[200px] rounded-full bg-[#4F46E5]/4" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollFadeIn className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#00AEEF]">
            Who is it for?
          </p>
          <h2 className="text-balance text-3xl font-extrabold leading-tight text-[#1A2B4A] md:text-4xl lg:text-[44px] lg:leading-[1.15]">
            <TypingText text="Perfect for Web Developers," />
            <br />
            <TypingText text="Real Estate Companies or Single Agents" delay={1200} />
          </h2>
          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#00AEEF]" />
        </ScrollFadeIn>

        <div className="grid gap-8 md:grid-cols-3">
          {cards.map((card, i) => (
            <ScrollFadeIn key={card.category} delay={i * 200}>
              <div
                className={`group relative flex flex-col items-center rounded-2xl border bg-white px-6 pb-8 pt-28 text-center transition-all duration-500 ${
                  activeCard === i
                    ? "border-transparent shadow-2xl scale-[1.03]"
                    : "border-[#E5E7EB] shadow-sm hover:shadow-xl hover:scale-[1.02]"
                }`}
                style={{
                  boxShadow: activeCard === i ? "0 20px 60px -12px " + card.accentColor + "25" : undefined,
                }}
                onMouseEnter={() => setActiveCard(i)}
              >
                <div
                  className="absolute left-0 top-0 h-1 w-full rounded-t-2xl transition-all duration-500"
                  style={{
                    backgroundColor: activeCard === i ? card.accentColor : "transparent",
                  }}
                />

                <div className="absolute -top-16 left-1/2 -translate-x-1/2">
                  <div className="relative h-32 w-32 md:h-36 md:w-36">
                    {activeCard === i && <PulsingRing color={card.accentColor} />}
                    <div
                      className="absolute inset-0 rounded-full transition-all duration-500"
                      style={{
                        backgroundColor: "rgba(0, 174, 239, 0.15)",
                        transform: activeCard === i ? "scale(1.15)" : "scale(1)",
                      }}
                    />
                    <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-white shadow-lg">
                      <img
                        src={card.image}
                        alt={card.alt}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div
                      className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-white"
                      style={{ backgroundColor: card.accentColor }}
                    >
                      <div
                        className="h-full w-full animate-ping rounded-full"
                        style={{ backgroundColor: card.accentColor, opacity: 0.4 }}
                      />
                    </div>
                  </div>
                </div>

                <p
                  className="mb-3 text-[11px] font-bold uppercase tracking-[0.15em]"
                  style={{ color: card.accentColor }}
                >
                  {card.category}
                </p>

                <h3 className="mb-5 text-xl font-extrabold leading-snug text-[#1A2B4A]">
                  {card.title}
                </h3>

                <div className="flex flex-col items-center gap-2.5">
                  {card.tags.map((tag, j) => (
                    <AnimatedTag
                      key={tag}
                      label={tag}
                      color={card.accentColor}
                      delay={i * 200 + j * 150 + 400}
                    />
                  ))}
                </div>

                <a
                  href="#"
                  className={`mt-6 inline-flex items-center gap-1.5 text-sm font-bold transition-all duration-300 ${
                    activeCard === i
                      ? "translate-y-0 opacity-100"
                      : "translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
                  }`}
                  style={{ color: card.accentColor }}
                >
                  Learn More
                  <svg
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </ScrollFadeIn>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-center gap-3">
          {cards.map((card, i) => (
            <button
              key={card.category}
              type="button"
              onClick={() => setActiveCard(i)}
              className="relative h-1.5 overflow-hidden rounded-full transition-all duration-300"
              style={{
                width: activeCard === i ? "48px" : "24px",
                backgroundColor: activeCard === i ? card.accentColor : "#D1D5DB",
              }}
              aria-label={`Select ${card.category}`}
            >
              {activeCard === i && (
                <span
                  className="absolute inset-0 origin-left animate-[progress_3.5s_linear]"
                  style={{ backgroundColor: card.accentColor + "60" }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes progress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>
    </section>
  )
}
