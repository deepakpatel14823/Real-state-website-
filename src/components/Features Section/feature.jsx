'use client';

import { useEffect, useRef, useState } from 'react';
import { MapPin, Bed, Bath, Ruler as Ruler2 } from 'lucide-react';

// Simple Image component for Vite
const Image = ({ src, alt, className, fill }) => {
  if (fill) {
    return (
      <img 
        src={src} 
        alt={alt} 
        className={`${className} absolute inset-0 w-full h-full object-cover`}
      />
    );
  }
  return (
    <img 
      src={src} 
      alt={alt} 
      className={className}
    />
  );
};

export default function PropertiesShowcase() {
  const [activeFilter, setActiveFilter] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const filters = [
    { id: 0, label: 'All', color: '#1A2B4A' },
    { id: 1, label: 'Apartments', color: '#00AEEF' },
    { id: 2, label: 'Houses', color: '#5EB95E' },
    { id: 3, label: 'Penthouses', color: '#F59E0B' },
    { id: 4, label: 'Townhouses', color: '#4F46E5' },
    { id: 5, label: 'Villas', color: '#E11D48' },
  ];

  const properties = [
    {
      id: 1,
      name: 'Luxury Apartment',
      image: '/1.jpg',
      price: '$450,000',
      location: 'Downtown District',
      beds: 3,
      baths: 2,
      sqft: 2500,
      type: 1,
      featured: true,
    },
    {
      id: 2,
      name: 'Modern House',
      image: '/2.jpg',
      price: '$650,000',
      location: 'Suburban Area',
      beds: 4,
      baths: 3,
      sqft: 3200,
      type: 2,
      featured: false,
    },
    {
      id: 3,
      name: 'Penthouse Suite',
      image: '/3.jpg',
      price: '$1,200,000',
      location: 'City Center',
      beds: 5,
      baths: 4,
      sqft: 4500,
      type: 3,
      featured: false,
    },
    {
      id: 4,
      name: 'Contemporary Townhouse',
      image: '/4.jpg',
      price: '$550,000',
      location: 'Riverside',
      beds: 3,
      baths: 2.5,
      sqft: 2800,
      type: 4,
      featured: false,
    },
    {
      id: 5,
      name: 'Mediterranean Villa',
      image: '/5.jpg',
      price: '$1,850,000',
      location: 'Coastal Heights',
      beds: 6,
      baths: 5,
      sqft: 5800,
      type: 5,
      featured: true,
    },
    {
      id: 6,
      name: 'Industrial Loft',
      image: '/6.jpg',
      price: '$380,000',
      location: 'Arts District',
      beds: 2,
      baths: 1,
      sqft: 1800,
      type: 1,
      featured: false,
    },
    {
      id: 7,
      name: 'Skyline Studio',
      image: '/7.jpg',
      price: '$275,000',
      location: 'Midtown Plaza',
      beds: 1,
      baths: 1,
      sqft: 950,
      type: 1,
      featured: false,
    },
    {
      id: 8,
      name: 'Urban Duplex',
      image: '/8.jpg',
      price: '$720,000',
      location: 'Greenfield Park',
      beds: 4,
      baths: 3,
      sqft: 3400,
      type: 2,
      featured: true,
    },
    {
      id: 9,
      name: 'Countryside Cottage',
      image: '/9.jpg',
      price: '$495,000',
      location: 'Willow Valley',
      beds: 3,
      baths: 2,
      sqft: 2200,
      type: 2,
      featured: false,
    },
    {
      id: 10,
      name: 'Beach Front Condo',
      image: '/images.jpg',
      price: '$890,000',
      location: 'Ocean Drive',
      beds: 3,
      baths: 2,
      sqft: 2100,
      type: 1,
      featured: true,
    },
    {
      id: 11,
      name: 'Mountain Retreat',
      image: '/Gemini_Generated_Image_fbgq36fbgq36fbgq.png',
      price: '$1,150,000',
      location: 'Highland Peaks',
      beds: 4,
      baths: 3,
      sqft: 3800,
      type: 2,
      featured: false,
    },
    {
      id: 12,
      name: 'City View Apartment',
      image: '/Gemini_Generated_Image_n4dthyn4dthyn4dt.png',
      price: '$425,000',
      location: 'Metro Center',
      beds: 2,
      baths: 2,
      sqft: 1600,
      type: 1,
      featured: false,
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

  const filteredProperties =
    activeFilter === 0
      ? properties
      : properties.filter((p) => p.type === activeFilter);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden"
    >
      {/* Background animation */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-100 rounded-full opacity-20 blur-3xl animate-pulse" />

      <div className="mx-auto max-w-7xl relative z-10">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-navy-900 mb-4">
            Featured Properties
          </h2>
          <p className="text-lg text-gray-600">
            Browse our latest listings and find your perfect property
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className="px-6 py-2 rounded-full font-semibold transition-all duration-300"
              style={{
                backgroundColor:
                  activeFilter === filter.id
                    ? filter.color
                    : 'transparent',
                color:
                  activeFilter === filter.id
                    ? 'white'
                    : filter.color,
                border: `2px solid ${filter.color}`,
                transform:
                  activeFilter === filter.id
                    ? 'scale(1.05)'
                    : 'scale(1)',
              }}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property, idx) => (
            <div
              key={property.id}
              className={`group relative transition-all duration-500 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: isVisible ? `${idx * 100}ms` : '0ms',
              }}
            >
              {/* Card wrapper */}
              <div className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-gray-300 shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                {/* Image container */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={property.image || "/placeholder.svg"}
                    alt={property.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Featured badge */}
                  {property.featured && (
                    <div className="absolute top-4 left-4 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                      Featured
                    </div>
                  )}

                  {/* Price badge */}
                  <div className="absolute top-4 right-4 bg-navy-900 text-white px-4 py-2 rounded-full font-bold">
                    {property.price}
                  </div>

                  {/* Bottom accent line - animated on hover */}
                  <div
                    className="absolute bottom-0 left-0 h-1 transition-all duration-500 w-0 group-hover:w-full"
                    style={{ backgroundColor: filters[property.type]?.color }}
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex-grow flex flex-col">
                  {/* Name */}
                  <h3 className="text-2xl font-bold text-navy-900 mb-2">
                    {property.name}
                  </h3>

                  {/* Location */}
                  <div className="flex items-center gap-2 text-gray-600 mb-4">
                    <MapPin className="w-5 h-5" />
                    <span>{property.location}</span>
                  </div>

                  {/* Specs */}
                  <div className="flex gap-6 mb-6 pt-4 border-t border-gray-200">
                    <div className="flex items-center gap-2">
                      <Bed className="w-5 h-5 text-blue-500" />
                      <span className="font-semibold text-gray-900">
                        {property.beds}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Bath className="w-5 h-5 text-green-500" />
                      <span className="font-semibold text-gray-900">
                        {property.baths}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Ruler2 className="w-5 h-5 text-amber-500" />
                      <span className="font-semibold text-gray-900">
                        {property.sqft} sqft
                      </span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <a 
                    href={`/property/${property.id}`}
                    className="w-full mt-auto bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 hover:shadow-lg inline-block text-center"
                  >
                    View Details
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
