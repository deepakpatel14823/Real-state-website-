"use client"

import React, { useEffect, useState, useRef } from "react"
import { useIsMobile } from '../Hooks/use-mobile';
import { useToast } from '../Hooks/use-toast';

/* ── Scroll-triggered fade-in ─────────────────────────── */
function ScrollFadeIn({
  children,
  delay = 0,
  className = "",
}) {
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

/* ── Blog card ────────────────────────────────────────── */
function BlogCard({
  category,
  title,
  excerpt,
  date,
  author,
  readTime,
  color,
  icon,
  delay,
  isFeatured,
}) {
  const [hover, setHover] = useState(false)

  return (
    <ScrollFadeIn delay={delay}>
      <div
        className={`group relative rounded-2xl bg-white transition-all duration-500 hover:shadow-xl ${
          isFeatured ? "border-2 md:col-span-2" : "border border-gray-200"
        }`}
        style={{
          borderColor: isFeatured ? color : undefined,
        }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        {/* Top accent bar */}
        <div
          className="h-1 w-full rounded-t-2xl"
          style={{ backgroundColor: hover ? color : "transparent" }}
        />

        <div className="p-6 md:p-8">
          {/* Category & icon */}
          <div className="flex items-center gap-3 mb-4">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-lg text-white"
              style={{ backgroundColor: color }}
            >
              {icon}
            </div>
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color }}
            >
              {category}
            </span>
          </div>

          {/* Title */}
          <h3 className="mb-3 text-lg md:text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
            {title}
          </h3>

          {/* Excerpt */}
          <p className="mb-6 text-gray-600 leading-relaxed line-clamp-3">
            {excerpt}
          </p>

          {/* Meta info */}
          <div className="flex flex-wrap items-center gap-4 border-t border-gray-100 pt-6">
            <span className="text-sm text-gray-500">{date}</span>
            <span className="text-sm text-gray-500">•</span>
            <span className="text-sm text-gray-500">{readTime}</span>
            <span className="text-sm text-gray-500">•</span>
            <span className="text-sm font-semibold text-gray-700">{author}</span>
          </div>

          {/* Read more link */}
          <a
            href="#"
            className={`mt-4 inline-flex items-center gap-2 font-semibold transition-all duration-300 ${
              hover ? "translate-x-2" : ""
            }`}
            style={{ color }}
          >
            Read Full Article
            <svg
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>

        {/* Bottom accent on hover */}
        <div
          className="absolute bottom-0 left-0 h-1 w-0 rounded-br-2xl transition-all duration-500 group-hover:w-full"
          style={{ backgroundColor: color }}
        />
      </div>
    </ScrollFadeIn>
  )
}

/* ── Blog data ────────────────────────────────────────── */
const blogPosts = [
  {
    category: "Guide",
    title: "How to Maximize Your Property Listings for Better Visibility",
    excerpt:
      "Learn proven strategies to optimize your property listings and attract more qualified buyers. From professional photography tips to compelling descriptions, we cover everything.",
    date: "Mar 15, 2026",
    author: "Sarah Johnson",
    readTime: "8 min read",
    color: "#00AEEF",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C6.5 6.253 2 10.998 2 17s4.5 10.747 10 10.747c5.5 0 10-4.998 10-10.747S17.5 6.253 12 6.253z" />
      </svg>
    ),
    isFeatured: true,
  },
  {
    category: "Trends",
    title: "2026 Real Estate Market Forecast: What to Expect",
    excerpt:
      "Insights into upcoming market trends, pricing predictions, and investment opportunities for the year ahead. Expert analysis from industry leaders.",
    date: "Mar 12, 2026",
    author: "Michael Chen",
    readTime: "6 min read",
    color: "#5EB95E",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8L5.257 19.485M5 7H3a2 2 0 00-2 2v8a2 2 0 002 2h2" />
      </svg>
    ),
    isFeatured: false,
  },
  {
    category: "Tips",
    title: "Building Trust with Clients: Best Practices for Real Estate Agents",
    excerpt:
      "Discover effective communication strategies and client relationship management techniques that can significantly improve your business success rate.",
    date: "Mar 10, 2026",
    author: "Emma Thompson",
    readTime: "7 min read",
    color: "#F59E0B",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    isFeatured: false,
  },
  {
    category: "Technology",
    title: "AI and Machine Learning in Real Estate: The Future is Here",
    excerpt:
      "Explore how artificial intelligence is revolutionizing property matching, pricing predictions, and customer service in the real estate industry.",
    date: "Mar 8, 2026",
    author: "David Wilson",
    readTime: "9 min read",
    color: "#4F46E5",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    isFeatured: false,
  },
  {
    category: "Marketing",
    title: "Social Media Strategies for Real Estate Agents in 2026",
    excerpt:
      "Master the latest social media trends and platforms to build your personal brand, generate leads, and convert followers into clients effectively.",
    date: "Mar 5, 2026",
    author: "Lisa Martinez",
    readTime: "10 min read",
    color: "#EC4899",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2V4l.586-.586z" />
      </svg>
    ),
    isFeatured: false,
  },
  {
    category: "Legal",
    title: "Understanding Real Estate Contracts: A Complete Guide",
    excerpt:
      "Navigate complex legal documents with confidence. Learn about essential clauses, common pitfalls, and how to protect your clients' interests.",
    date: "Mar 2, 2026",
    author: "Robert Anderson",
    readTime: "12 min read",
    color: "#6B7280",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    isFeatured: true,
  },
  {
    category: "Investment",
    title: "Rental Property Investment: Maximizing ROI in 2026",
    excerpt:
      "Discover the most profitable markets, financing strategies, and property management techniques to build a successful rental portfolio.",
    date: "Feb 28, 2026",
    author: "James Taylor",
    readTime: "8 min read",
    color: "#10B981",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    isFeatured: false,
  },
  {
    category: "Design",
    title: "Home Staging Secrets That Sell Properties Faster",
    excerpt:
      "Professional home staging techniques that can increase property value by thousands and reduce time on market by weeks.",
    date: "Feb 25, 2026",
    author: "Amanda Foster",
    readTime: "6 min read",
    color: "#F97316",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    isFeatured: false,
  },
  {
    category: "Finance",
    title: "Mortgage Rate Trends: What Homebuyers Need to Know",
    excerpt:
      "Expert analysis of current mortgage rates, future predictions, and strategies to secure the best financing for your clients.",
    date: "Feb 22, 2026",
    author: "Jennifer Lee",
    readTime: "7 min read",
    color: "#8B5CF6",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    isFeatured: false,
  },
  {
    category: "Sustainability",
    title: "Green Homes: The Future of Real Estate",
    excerpt:
      "How eco-friendly features and sustainable building practices are reshaping property values and buyer preferences in today's market.",
    date: "Feb 19, 2026",
    author: "Christopher Green",
    readTime: "9 min read",
    color: "#059669",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    isFeatured: true,
  },
]

/* ── Main Section ─────────────────────────────────────── */
export default function BlogSection() {
  const isMobile = useIsMobile();
  const { toast } = useToast();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-gray-50 via-white to-blue-50 py-20 lg:py-28">
      {/* Background accents */}
      <div className="pointer-events-none absolute left-0 top-1/4 h-96 w-96 rounded-full bg-blue-100 blur-3xl opacity-20" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-green-100 blur-3xl opacity-20" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <ScrollFadeIn className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
            Resources & Insights
          </p>
          <h2 className="text-balance text-3xl font-extrabold leading-tight text-gray-900 md:text-4xl lg:text-[44px] lg:leading-[1.15]">
            Latest Articles & Tips
          </h2>
          <p className="mt-6 text-lg text-gray-600">
            Stay updated with industry trends, tips, and best practices for real estate success.
          </p>
          <div className="mx-auto mt-8 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 via-green-500 to-amber-500" />
        </ScrollFadeIn>

        {/* Blog grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, i) => (
            <BlogCard
              key={post.title}
              category={post.category}
              title={post.title}
              excerpt={post.excerpt}
              date={post.date}
              author={post.author}
              readTime={post.readTime}
              color={post.color}
              icon={post.icon}
              delay={i * 100}
              isFeatured={post.isFeatured}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <ScrollFadeIn delay={500} className="mt-16 flex flex-col items-center gap-6">
          <div className="text-center">
            <p className="text-lg text-gray-600 mb-2">
              Want to read more?
            </p>
            <p className="text-sm text-gray-500">
              Explore our full archive of articles, guides, and industry insights
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <button 
              onClick={() => {
                toast({
                  title: "Blog Navigation",
                  description: "Opening full blog archive...",
                });
                window.open('/blog', '_blank');
              }}
              className="rounded-lg bg-gradient-to-r from-blue-600 to-green-600 px-8 py-3 font-semibold text-white transition-all hover:shadow-lg hover:from-blue-700 hover:to-green-700 hover:scale-105"
            >
              Visit Our Blog
            </button>
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="rounded-lg border border-gray-300 bg-white px-8 py-3 font-semibold text-gray-700 transition-all hover:bg-gray-50 hover:border-gray-400 hover:shadow-md"
            >
              Back to Top
            </button>
          </div>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Updated weekly</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
              <span>{blogPosts.length} articles</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              <span>8 categories</span>
            </div>
          </div>
        </ScrollFadeIn>
      </div>
    </section>
  )
}
