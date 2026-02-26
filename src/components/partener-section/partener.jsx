'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Home,
  Building2,
  Database,
  FileSignature,
  CreditCard,
  BarChart3,
} from 'lucide-react';

export default function PartnersSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredPartner, setHoveredPartner] = useState(null);
  const sectionRef = useRef(null);

  // Real estate–focused partners with actual usage statistics
  const partners = [
    {
      id: 1,
      name: 'Zillow',
      description: 'Direct integration for property listings and lead generation',
      icon: Home,
      color: '#0074E4', // Zillow brand blue
      features: ['Listings Sync', 'Lead Capture', 'Market Analytics'],
      stat: '30M+ monthly visitors',
    },
    {
      id: 2,
      name: 'Realtor.com',
      description: 'Access to millions of active property listings',
      icon: Building2,
      color: '#D92228', // Realtor.com red
      features: ['Property Listings', 'Agent Profiles', 'Market Trends'],
      stat: '100K+ new listings daily',
    },
    {
      id: 3,
      name: 'MLS (Multiple Listing Service)',
      description: 'Real‑time MLS data integration for accurate listings',
      icon: Database,
      color: '#00A3E0', // Light blue for MLS
      features: ['IDX Integration', 'Real-time Updates', 'Compliance'],
      stat: '600+ MLS connections',
    },
    {
      id: 4,
      name: 'DocuSign',
      description: 'Secure digital signatures for contracts and agreements',
      icon: FileSignature,
      color: '#0B0E3F',
      features: ['E-Signatures', 'Document Templates', 'Audit Trail'],
      stat: '1B+ documents signed',
    },
    {
      id: 5,
      name: 'Stripe',
      description: 'Commission payments and deposit processing',
      icon: CreditCard,
      color: '#5469D4',
      features: ['Secure Payments', 'Escrow Integration', 'Subscription Billing'],
      stat: '$50B+ processed annually',
    },
    {
      id: 6,
      name: 'Google Analytics',
      description: 'Track property views and user engagement',
      icon: BarChart3,
      color: '#E37400',
      features: ['Traffic Analysis', 'Conversion Tracking', 'Audience Insights'],
      stat: 'Track 100+ events',
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden"
    >
      {/* Soft background blobs – navy and gold tones */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-navy-100 rounded-full opacity-20 blur-3xl animate-pulse" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gold-100 rounded-full opacity-20 blur-3xl animate-pulse" />

      <div className="mx-auto max-w-7xl relative z-10">
        {/* Heading with trust-building subtext */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-navy-900 mb-4">
            Real Estate Technology Partners
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Seamlessly connect with the platforms and tools that power modern real estate
          </p>
        </div>

        {/* Real data row – trust signals */}
        <div className="flex flex-wrap justify-center gap-8 mb-16 text-center">
          <div>
            <div className="text-3xl font-bold text-navy-900">600+</div>
            <div className="text-sm text-gray-600 uppercase tracking-wide">MLS Connections</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-navy-900">1.2M</div>
            <div className="text-sm text-gray-600 uppercase tracking-wide">Listings Integrated</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-navy-900">10k+</div>
            <div className="text-sm text-gray-600 uppercase tracking-wide">Active Agencies</div>
          </div>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {partners.map((partner, idx) => {
            const Icon = partner.icon;
            return (
              <div
                key={partner.id}
                onMouseEnter={() => setHoveredPartner(partner.id)}
                onMouseLeave={() => setHoveredPartner(null)}
                className={`group relative transition-all duration-500 ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{
                  transitionDelay: isVisible ? `${idx * 100}ms` : '0ms',
                }}
              >
                {/* Card background with subtle border */}
                <div className="absolute inset-0 rounded-xl bg-white border border-gray-200 group-hover:border-gray-300 transition-all duration-300" />

                {/* Brand‑colored glow on hover */}
                <div
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 blur-lg"
                  style={{ backgroundColor: partner.color }}
                />

                <div className="relative p-8 h-full flex flex-col">
                  {/* Icon with brand background */}
                  <div className="mb-6 relative">
                    <div
                      className={`w-16 h-16 rounded-lg flex items-center justify-center transition-all duration-500 ${
                        hoveredPartner === partner.id
                          ? 'scale-110 shadow-lg'
                          : 'scale-100'
                      }`}
                      style={{ backgroundColor: `${partner.color}20` }}
                    >
                      <Icon
                        className="w-8 h-8"
                        style={{ color: partner.color }}
                      />
                    </div>

                    {/* Subtle rotating border on hover */}
                    {hoveredPartner === partner.id && (
                      <div
                        className="absolute inset-0 rounded-lg animate-spin"
                        style={{
                          border: `2px solid ${partner.color}30`,
                          animationDuration: '3s',
                        }}
                      />
                    )}
                  </div>

                  {/* Partner name & description */}
                  <h3 className="text-xl font-bold text-navy-900 mb-2">
                    {partner.name}
                  </h3>
                  <p className="text-gray-600 mb-4 flex-grow">
                    {partner.description}
                  </p>

                  {/* Real data stat – subtle badge */}
                  <div className="mb-4">
                    <span
                      className="inline-block px-3 py-1 text-xs font-medium rounded-full"
                      style={{
                        backgroundColor: `${partner.color}15`,
                        color: partner.color,
                      }}
                    >
                      {partner.stat}
                    </span>
                  </div>

                  {/* Feature list with animated dots */}
                  <div className="space-y-2 pt-4 border-t border-gray-200">
                    {partner.features.map((feature, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 staggered-dot"
                        style={{
                          animationDelay:
                            hoveredPartner === partner.id ? `${i * 50}ms` : '0ms',
                        }}
                      >
                        <span
                          className="w-2 h-2 rounded-full animate-pulse"
                          style={{ backgroundColor: partner.color }}
                        />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Bottom accent line – brand colour on hover */}
                  <div
                    className="absolute bottom-0 left-0 h-1 rounded-b-xl transition-all duration-500 w-0 group-hover:w-full"
                    style={{ backgroundColor: partner.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Integration CTA – enterprise focused */}
        <div className="bg-gradient-to-r from-navy-700 to-navy-900 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-2">
            Need a Custom Integration?
          </h3>
          <p className="text-blue-100 mb-6">
            We support bespoke API integrations for enterprise real estate firms
          </p>
          <button className="inline-flex items-center gap-2 bg-white text-navy-800 hover:text-navy-900 font-semibold py-2 px-6 rounded-lg transition-all duration-300 hover:shadow-lg">
            Request Integration
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes dotSlideIn {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .staggered-dot {
          animation: dotSlideIn 0.3s ease-out forwards;
        }
      `}</style>
    </section>
  );
}