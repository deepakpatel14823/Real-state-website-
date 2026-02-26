'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: "/1.jpg",
      title: "Sunset Villa Estate",
      description: "Luxury living with panoramic sunset views"
    },
    {
      image: "/10.jpeg",
      title: "Modern Downtown Apartment",
      description: "Contemporary urban living spaces"
    },
    {
      image: "/11.jpeg",
      title: "Suburban Family Home",
      description: "Perfect for families"
    },
    {
      image: "/12.jpeg",
      title: "Beach Front Condo",
      description: "Ocean view luxury condominiums"
    },
    {
      image: "/13.jpeg",
      title: "Mountain Retreat House",
      description: "Scenic mountain escape property"
    },
    {
      image: "/14.jpeg",
      title: "Luxury Penthouse Suite",
      description: "Premium city skyline living"
    },
    {
      image: "/15.jpeg",
      title: "Garden Paradise Villa",
      description: "Private tropical garden estate"
    },
    {
      image: "/16.jpeg",
      title: "Urban Skyline Loft",
      description: "Modern loft with city views"
    },
    {
      image: "/17.jpeg",
      title: "Lake Front",
      description: "Waterfront properties"
    },
    {
      image: "/18.jpeg",
      title: "Luxury Estates",
      description: "Premium estates"
    },
    {
      image: "/19.jpeg",
      title: "Smart Investment",
      description: "Best value properties"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-[600px] overflow-hidden">
      {/* Image Slider */}
      <div className="relative h-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
        ))}
        
        {/* Content Overlay */}
        <div className="absolute inset-0 flex items-center justify-center text-center text-white">
          <div className="max-w-4xl px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
              {slides[currentSlide].title}
            </h1>
            <p className="text-xl md:text-2xl drop-shadow-lg">
              {slides[currentSlide].description}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                View Properties
              </button>
              <button className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white px-8 py-3 rounded-lg font-semibold transition-colors border border-white/30">
                Learn More
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentSlide ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
