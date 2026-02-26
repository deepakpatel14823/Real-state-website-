'use client';

import { useEffect, useRef, useState } from 'react';
import { Star } from 'lucide-react';
import { useIsMobile } from '../Hooks/use-mobile';
import { useToast } from '../Hooks/use-toast';

export default function TestimonialsSection() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const sectionRef = useRef(null);
  const isMobile = useIsMobile();
  const { toast } = useToast();

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Mitchell',
      title: 'Real Estate Agent',
      company: 'Mitchell Realty Group',
      image: '/images/avatar-sarah.jpg',
      quote:
        'Houzez transformed how I manage my property listings. The MLS integration saves me hours every week, and my clients love the intuitive interface.',
      rating: 5,
      color: '#00AEEF',
    },
    {
      id: 2,
      name: 'John Anderson',
      title: 'Broker & Developer',
      company: 'Anderson Properties',
      image: '/images/avatar-john.jpg',
      quote:
        'As a web developer, I appreciate the flexibility and customization options. This theme gives my clients exactly what they need without compromise.',
      rating: 5,
      color: '#5EB95E',
    },
    {
      id: 3,
      name: 'Emma Rodriguez',
      title: 'Property Manager',
      company: 'Urban Estates',
      image: '/images/avatar-emma.jpg',
      quote:
        'The lead management features are exceptional. We\'ve increased our conversion rate by 40% since switching to Houzez. Highly recommended!',
      rating: 5,
      color: '#F59E0B',
    },
    {
      id: 4,
      name: 'Michael Chen',
      title: 'Agency Owner',
      company: 'Metro Real Estate',
      image: '/images/avatar-michael.jpg',
      quote:
        'Outstanding support and incredible features. Houzez handles everything we need and more. Our team couldn\'t be happier with this choice.',
      rating: 5,
      color: '#4F46E5',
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

  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
      setProgress(0);
    }, 6000);

    return () => clearInterval(interval);
  }, [isVisible, testimonials.length]);

  useEffect(() => {
    if (!isVisible) return;

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + 1.67;
      });
    }, 100);

    return () => clearInterval(progressInterval);
  }, [isVisible]);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-green-50 to-white overflow-hidden"
    >
      {/* Background blobs */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-green-200 rounded-full opacity-20 blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-5 w-72 h-72 bg-blue-200 rounded-full opacity-20 blur-3xl animate-pulse" />

      <div className="mx-auto max-w-7xl relative z-10">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-navy-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-gray-600">
            Join thousands of satisfied users worldwide
          </p>
        </div>

        {/* Testimonials Display */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, idx) => (
            <div
              key={testimonial.id}
              className={`group transition-all duration-500 ${
                activeTestimonial === idx
                  ? 'lg:col-span-2 opacity-100 scale-100'
                  : 'opacity-50 scale-95'
              }`}
            >
              <div className="bg-white rounded-xl border border-gray-200 p-8 h-full hover:shadow-xl transition-all duration-300">
                {/* Color accent bar */}
                <div
                  className="absolute top-0 left-0 h-1 rounded-t-xl transition-all duration-500"
                  style={{
                    backgroundColor: testimonial.color,
                    width: activeTestimonial === idx ? '100%' : '0%',
                  }}
                />

                {/* Quote mark */}
                <div className="text-5xl font-bold opacity-10 mb-4" style={{ color: testimonial.color }}>
                  "
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5"
                      fill="#F59E0B"
                      color="#F59E0B"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-700 mb-6 leading-relaxed text-lg">
                  {testimonial.quote}
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
                  <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center">
                    <span className="text-lg font-bold text-gray-600">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.title}</p>
                    <p className="text-xs text-gray-500">{testimonial.company}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Progress indicators */}
        <div className="flex justify-center gap-3 mb-12">
          {testimonials.map((_, idx) => (
            <div
              key={idx}
              className="h-1 bg-gray-300 rounded-full overflow-hidden cursor-pointer transition-all duration-300 hover:bg-gray-400"
              style={{ width: '50px' }}
              onClick={() => {
                setActiveTestimonial(idx);
                setProgress(0);
              }}
            >
              <div
                className="h-full transition-all duration-100 rounded-full"
                style={{
                  width: activeTestimonial === idx ? `${progress}%` : '0%',
                  backgroundColor: testimonials[idx].color,
                }}
              />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <button 
            onClick={() => {
              toast({
                title: "Free Trial Started",
                description: "Welcome! Your free trial has been activated.",
              });
            }}
            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 hover:shadow-lg"
          >
            Start Free Trial
          </button>
        </div>
      </div>
    </section>
  );
}
