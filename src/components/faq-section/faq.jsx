'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const faqs = [
    {
      id: 1,
      question: 'What is HARIOM RAJPUT Real Estate?',
      answer: 'HARIOM RAJPUT Real Estate is a premium property company specializing in Indore\'s premium locations. We offer expert property consultation with 64 satisfied clients and 216 followers.',
      color: '#00AEEF',
    },
    {
      id: 2,
      question: 'Where are your properties located?',
      answer: 'We specialize in premium locations in Indore, including plots in Vijay Nagar. Our office is at 404,408 Vikas Garden, 54 SCH Vijay Nagar, Indore.',
      color: '#5EB95E',
    },
    {
      id: 3,
      question: 'How can I contact HARIOM RAJPUT?',
      answer: 'Call us at 78981 22559 or WhatsApp at 7898-122559. Visit our office at 404,408 Vikas Garden, Vijay Nagar, Indore - 452010.',
      color: '#F59E0B',
    },
    {
      id: 4,
      question: 'What services do you offer?',
      answer: 'We offer comprehensive real estate services including property sales, plot investments, and premium location deals in Indore\'s best areas with 24.3K views.',
      color: '#4F46E5',
    },
    {
      id: 5,
      question: 'Who is the contact person?',
      answer: 'Hariom Rajput is the main contact person. Reach him directly at 7898-122559 for all your real estate needs in Indore premium locations.',
      color: '#EC4899',
    },
    {
      id: 6,
      question: 'What makes HARIOM RAJPUT special?',
      answer: 'With 43 posts showcasing expertise, 216 followers, and 24.3K views in 30 days, we are Indore\'s trusted real estate partner for premium properties.',
      color: '#8B5CF6',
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
      {/* Background blobs */}
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-indigo-100 rounded-full opacity-20 blur-3xl animate-pulse" />
      <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-pink-100 rounded-full opacity-20 blur-3xl animate-pulse" />

      <div className="mx-auto max-w-3xl relative z-10">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-navy-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">
            Find answers to common questions about HARIOM RAJPUT Real Estate
          </p>
        </div>

        {/* FAQs */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={faq.id}
              className={`group transition-all duration-500 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-4'
              }`}
              style={{
                transitionDelay: isVisible ? `${idx * 75}ms` : '0ms',
              }}
            >
              <div className="bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-all duration-300 overflow-hidden hover:shadow-md">
                {/* Question - always visible */}
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === idx ? -1 : idx)
                  }
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left transition-all duration-300 hover:bg-gray-50"
                >
                  <span className="text-lg font-semibold text-navy-900">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${
                      openIndex === idx
                        ? 'rotate-180'
                        : 'rotate-0'
                    }`}
                    style={{ color: faq.color }}
                  />
                </button>

                {/* Bottom accent line - animated */}
                <div
                  className="absolute bottom-0 left-0 h-1 transition-all duration-300 rounded-b-lg"
                  style={{
                    backgroundColor: faq.color,
                    width: openIndex === idx ? '100%' : '0%',
                  }}
                />

                {/* Answer - expandable */}
                <div
                  className="overflow-hidden transition-all duration-300 border-t border-gray-200"
                  style={{
                    maxHeight:
                      openIndex === idx
                        ? '500px'
                        : '0px',
                  }}
                >
                  <p className="px-6 py-4 text-gray-700 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Details Section */}
        <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8 mb-12 border border-blue-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Contact HARIOM RAJPUT Real Estate</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600">👤</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Contact Person</p>
                  <p className="text-gray-600">Hariom Rajput</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600">📞</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Phone</p>
                  <p className="text-gray-600">78981 22559</p>
                  <p className="text-sm text-gray-500">WhatsApp: 7898-122559</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-purple-600">🌐</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Website</p>
                  <p className="text-gray-600">wa.aisensy.com/aaarmc</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-purple-600">📍</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Office Address</p>
                  <p className="text-gray-600">404,408 Vikas Garden</p>
                  <p className="text-gray-600">54 SCH Vijay Nagar</p>
                  <p className="text-gray-600">Indore, India - 452010</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                  <span className="text-amber-600">🏢</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Specialization</p>
                  <p className="text-gray-600">Indore Premium Locations</p>
                  <p className="text-gray-600">Plots & Properties</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <span className="text-red-600">📈</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Business Stats</p>
                  <p className="text-gray-600">64 Satisfied Clients</p>
                  <p className="text-gray-600">216 Followers</p>
                  <p className="text-gray-600">24.3K Views (30 days)</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Footer */}
        <div className="mt-16 bg-gradient-to-r from-blue-500 to-green-500 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-2">
            Still have questions?
          </h3>
          <p className="text-blue-100 mb-6">
            Can't find the answer you're looking for? Our support team is here
            to help.
          </p>
          <button className="inline-flex items-center gap-2 bg-white text-blue-600 hover:text-blue-700 font-semibold py-2 px-6 rounded-lg transition-all duration-300 hover:shadow-lg">
            Contact Support
          </button>
        </div>
      </div>
    </section>
  );
}