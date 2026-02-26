'use client';

import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { useIsMobile } from '../Hooks/use-mobile';
import { useToast } from '../Hooks/use-toast';

export default function PricingSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const isMobile = useIsMobile();
  const { toast } = useToast();

  const plans = [
    {
      id: 1,
      name: 'Starter',
      price: '$29',
      period: '/month',
      description: 'Perfect for freelancers and small agencies',
      color: '#00AEEF',
      features: [
        'Up to 10 property listings',
        'Basic property search',
        'Email support',
        'Standard templates',
        'Mobile responsive',
      ],
      popular: false,
    },
    {
      id: 2,
      name: 'Professional',
      price: '$79',
      period: '/month',
      description: 'For active real estate professionals',
      color: '#5EB95E',
      features: [
        'Unlimited property listings',
        'Advanced search filters',
        'Lead management system',
        'Premium templates',
        'Mobile responsive',
        'Priority email support',
        'MLS integration',
      ],
      popular: true,
    },
    {
      id: 3,
      name: 'Enterprise',
      price: '$199',
      period: '/month',
      description: 'For large agencies and brokers',
      color: '#F59E0B',
      features: [
        'Everything in Professional',
        'Unlimited team members',
        'Advanced analytics',
        'CRM integration',
        '24/7 phone support',
        'Custom branding',
        'API access',
        'Dedicated account manager',
      ],
      popular: false,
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
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-amber-50 to-white overflow-hidden"
    >
      {/* Background blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-amber-200 rounded-full opacity-20 blur-3xl animate-pulse" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-green-200 rounded-full opacity-20 blur-3xl animate-pulse" />

      <div className="mx-auto max-w-7xl relative z-10">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-navy-900 mb-4">
            Simple & Transparent Pricing
          </h2>
          <p className="text-lg text-gray-600">
            Choose the perfect plan for your business needs
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-6">
          {plans.map((plan, idx) => (
            <div
              key={plan.id}
              className={`group relative transition-all duration-500 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              } ${plan.popular ? 'md:scale-105' : ''}`}
              style={{
                transitionDelay: isVisible ? `${idx * 150}ms` : '0ms',
              }}
            >
              {/* Top colored bar */}
              <div
                className="h-1 rounded-t-xl"
                style={{ backgroundColor: plan.color }}
              />

              {/* Card content */}
              <div className="bg-white rounded-b-xl border border-gray-200 p-8 shadow-lg hover:shadow-xl transition-all duration-300 h-full flex flex-col relative">
                {/* Popular badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-green-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                    Most Popular
                  </div>
                )}

                {/* Plan name */}
                <h3 className="text-2xl font-bold text-navy-900 mb-2">
                  {plan.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 mb-6">{plan.description}</p>

                {/* Price */}
                <div className="mb-8">
                  <span
                    className="text-5xl font-bold"
                    style={{ color: plan.color }}
                  >
                    {plan.price}
                  </span>
                  <span className="text-gray-600">{plan.period}</span>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => {
                    toast({
                      title: "Plan Selected",
                      description: `You've selected the ${plan.name} plan!`,
                    });
                  }}
                  className="w-full py-3 px-4 rounded-lg font-semibold transition-all duration-300 mb-8 hover:shadow-lg"
                  style={{
                    backgroundColor: plan.popular ? plan.color : 'transparent',
                    color: plan.popular ? 'white' : plan.color,
                    border: `2px solid ${plan.color}`,
                    transform: plan.popular ? 'scale(1)' : 'scale(1)',
                  }}
                >
                  Get Started
                </button>

                {/* Features list */}
                <div className="space-y-4 flex-grow">
                  {plan.features.map((feature, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 staggered-check"
                      style={{
                        animationDelay: isVisible ? `${i * 50}ms` : '0ms',
                      }}
                    >
                      <div
                        className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5"
                        style={{ backgroundColor: `${plan.color}20` }}
                      >
                        <Check
                          className="w-4 h-4"
                          style={{ color: plan.color }}
                        />
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Bottom accent line - animated on hover */}
                <div
                  className="absolute bottom-0 left-0 h-1 rounded-b-xl transition-all duration-500 w-0 group-hover:w-full"
                  style={{ backgroundColor: plan.color }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-4">
            Need a custom solution? Let's talk!
          </p>
          <button 
            onClick={() => {
              toast({
                title: "Sales Contact",
                description: "Our sales team will contact you soon!",
              });
            }}
            className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 hover:shadow-lg"
          >
            Contact Sales
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes checkSlideIn {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .staggered-check {
          animation: checkSlideIn 0.4s ease-out forwards;
        }
      `}</style>
    </section>
  );
}
