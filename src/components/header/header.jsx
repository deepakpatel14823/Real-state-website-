"use client"

import { useState, useRef, useEffect } from "react"
import { ChevronDown } from "lucide-react"

const navItems = [
  { label: "HOME", href: "#" },
  
  {
    label: "PROPERTIES",
    href: "#",
    
    children: [
      { label: "Residential", href: "#" },
      { label: "Commercial", href: "#" },
      { label: "Industrial", href: "#" },
    ],
  },
  { label: "FAQ", href: "/faq" },
  { label: "BLOG", href: "#" },
  { label: "HELP", href: "#" },
]

export default function Header() {
  const [openDropdown, setOpenDropdown] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <div className="relative">
            <img
              src="/logiooooooooo.png"
              alt="HARIOM RAJPUT Logo"
              className="h-12 w-12 rounded-full object-cover shadow-lg ring-2 ring-blue-500/20"
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-xl font-bold tracking-wide bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">HARIOM RAJPUT</span>
            <span className="text-sm font-medium text-gray-500 tracking-widest"></span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" ref={dropdownRef}>
          {navItems.map((item) => (
            <div key={item.label} className="relative">
              {item.children ? (
                <>
                  <button
                    onClick={() =>
                      setOpenDropdown(openDropdown === item.label ? null : item.label)
                    }
                    className="relative flex items-center gap-1 px-3 py-2 text-sm font-medium text-foreground transition-colors hover:text-[#00AEEF]"
                  >
                    {item.badge && (
                      <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded bg-[#5EB95E] px-1.5 py-0.5 text-[9px] font-bold leading-none text-white">
                        {item.badge}
                      </span>
                    )}
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                  {openDropdown === item.label && (
                    <div className="absolute left-0 top-full z-50 mt-1 min-w-[180px] rounded-md border border-border bg-background py-1 shadow-lg">
                      {item.children.map((child) => (
                        <a
                          key={child.label}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-foreground transition-colors hover:bg-muted hover:text-[#00AEEF]"
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <a
                  href={item.href}
                  className="px-3 py-2 text-sm font-medium text-foreground transition-colors hover:text-[#00AEEF]"
                >
                  {item.label}
                </a>
              )}
            </div>
          ))}
        </nav>

        {/* Quick Contact Info */}
        <div className="hidden lg:flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2 text-gray-600">
            <span>📞</span>
            <span>78981 22559</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <span>👤</span>
            <span>Hariom Rajput</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <span>🌐</span>
            <span>wa.aisensy.com/aaarmc</span>
          </div>
        </div>

        {/* CTA Button */}
        <a
          href="#"
          className="hidden rounded-full bg-[#5EB95E] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4ea24e] lg:inline-block"
        >
          Post Property
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-md text-foreground lg:hidden"
          aria-label="Toggle menu"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="border-t border-border bg-background px-4 pb-4 lg:hidden">
          <nav className="flex flex-col gap-1 pt-2">
            {navItems.map((item) => (
              <div key={item.label}>
                {item.children ? (
                  <>
                    <button
                      onClick={() =>
                        setOpenDropdown(openDropdown === item.label ? null : item.label)
                      }
                      className="flex w-full items-center justify-between py-2 text-sm font-medium text-foreground"
                    >
                      <span className="flex items-center gap-2">
                        {item.label}
                        {item.badge && (
                          <span className="rounded bg-[#5EB95E] px-1.5 py-0.5 text-[9px] font-bold leading-none text-white">
                            {item.badge}
                          </span>
                        )}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${openDropdown === item.label ? "rotate-180" : ""}`}
                      />
                    </button>
                    {openDropdown === item.label && (
                      <div className="flex flex-col gap-1 pl-4">
                        {item.children.map((child) => (
                          <a
                            key={child.label}
                            href={child.href}
                            className="py-1.5 text-sm text-muted-foreground transition-colors hover:text-[#00AEEF]"
                          >
                            {child.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <a
                    href={item.href}
                    className="block py-2 text-sm font-medium text-foreground transition-colors hover:text-[#00AEEF]"
                  >
                    {item.label}
                  </a>
                )}
              </div>
            ))}
          </nav>
          <a
            href="#"
            className="mt-3 block w-full rounded-full bg-[#5EB95E] py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#4ea24e]"
          >
            Buy Houzez
          </a>
        </div>
      )}
    </header>
  )
}
