'use client';

import { useEffect, useRef, useState } from 'react';
import { MapPin, Bed, Bath, Ruler as Ruler2, Heart, Share2, Calendar } from 'lucide-react';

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
  const [favorites, setFavorites] = useState([]);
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
      image: '/images/property-luxury-apartment.jpg',
      price: '$450,000',
      location: 'Downtown District',
      beds: 3,
      baths: 2,
      sqft: 2500,
      type: 1,
      featured: true,
      yearBuilt: 2020,
      garage: 2,
      description: 'Modern luxury living in the heart of the city',
    },
    {
      id: 2,
      name: 'Modern House',
      image: '/images/property-modern-house.jpg',
      price: '$650,000',
      location: 'Suburban Area',
      beds: 4,
      baths: 3,
      sqft: 3200,
      type: 2,
      featured: false,
      yearBuilt: 2019,
      garage: 2,
      description: 'Perfect family home with spacious rooms',
    },
    {
      id: 3,
      name: 'Penthouse Suite',
      image: '/images/property-penthouse.jpg',
      price: '$1,200,000',
      location: 'City Center',
      beds: 5,
      baths: 4,
      sqft: 4500,
      type: 3,
      featured: false,
      yearBuilt: 2021,
      garage: 3,
      description: 'Exclusive penthouse with panoramic city views',
    },
    {
      id: 4,
      name: 'Contemporary Townhouse',
      image: '/images/property-townhouse.jpg',
      price: '$550,000',
      location: 'Riverside',
      beds: 3,
      baths: 2.5,
      sqft: 2800,
      type: 4,
      featured: false,
      yearBuilt: 2018,
      garage: 1,
      description: 'Stylish townhouse with modern amenities',
    },
    {
      id: 5,
      name: 'Mediterranean Villa',
      image: '/images/property-villa.jpg',
      price: '$1,850,000',
      location: 'Coastal Heights',
      beds: 6,
      baths: 5,
      sqft: 5800,
      type: 5,
      featured: true,
      yearBuilt: 2017,
      garage: 4,
      description: 'Luxurious Mediterranean-style villa with ocean views',
    },
    {
      id: 6,
      name: 'Industrial Loft',
      image: '/images/property-loft.jpg',
      price: '$380,000',
      location: 'Arts District',
      beds: 2,
      baths: 1,
      sqft: 1800,
      type: 1,
      featured: false,
      yearBuilt: 2020,
      garage: 1,
      description: 'Trendy loft in vibrant arts district',
    },
    {
      id: 7,
      name: 'Skyline Studio',
      image: '/images/property-studio.jpg',
      price: '$275,000',
      location: 'Midtown Plaza',
      beds: 1,
      baths: 1,
      sqft: 950,
      type: 1,
      featured: false,
      yearBuilt: 2022,
      garage: 0,
      description: 'Efficient studio with amazing skyline views',
    },
    {
      id: 8,
      name: 'Urban Duplex',
      image: '/images/property-duplex.jpg',
      price: '$720,000',
      location: 'Greenfield Park',
      beds: 4,
      baths: 3,
      sqft: 3400,
      type: 2,
      featured: true,
      yearBuilt: 2019,
      garage: 2,
      description: 'Modern duplex with separate living units',
    },
    {
      id: 9,
      name: 'Countryside Cottage',
      image: '/images/property-cottage.jpg',
      price: '$495,000',
      location: 'Willow Valley',
      beds: 3,
      baths: 2,
      sqft: 2200,
      type: 2,
      featured: false,
      yearBuilt: 2016,
      garage: 1,
      description: 'Charming cottage in peaceful countryside',
    },
  ];

  const toggleFavorite = (propertyId) => {
    setFavorites(prev => 
      prev.includes(propertyId) 
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    );
  };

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
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 via-white to-blue-50 overflow-hidden"
    >
      {/* Background animations */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-100 rounded-full opacity-20 blur-3xl animate-pulse" />
      <div className="absolute -bottom-20 -left-40 w-60 h-60 bg-green-100 rounded-full opacity-15 blur-2xl animate-pulse delay-75" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-2 h-20 bg-gradient-to-b from-blue-200 to-transparent opacity-30" />
      <div className="absolute top-32 right-20 w-2 h-16 bg-gradient-to-b from-green-200 to-transparent opacity-30" />

      <div className="mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
            Premium Properties
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Discover Your Dream Home
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our handpicked selection of premium properties in prime locations
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg ${
                activeFilter === filter.id
                  ? 'shadow-lg ring-4 ring-offset-2'
                  : 'hover:ring-2 hover:ring-offset-1'
              }`}
              style={{
                backgroundColor:
                  activeFilter === filter.id
                    ? filter.color
                    : 'white',
                color:
                  activeFilter === filter.id
                    ? 'white'
                    : filter.color,
                borderColor: filter.color,
                borderWidth: '2px',
                ringColor: filter.color,
              }}
            >
              {filter.label}
              {activeFilter === filter.id && (
                <span className="ml-2 w-1.5 h-1.5 bg-white rounded-full animate-ping"></span>
              )}
            </button>
          ))}
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property, idx) => (
            <div
              key={property.id}
              className={`group relative transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: isVisible ? `${idx * 150}ms` : '0ms',
              }}
            >
              {/* Card wrapper */}
              <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-blue-300 shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex flex-col transform hover:-translate-y-2">
                {/* Image container */}
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={property.image || "/placeholder.svg"}
                    alt={property.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  {/* Featured badge */}
                  {property.featured && (
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg flex items-center">
                      <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></span>
                      Featured
                    </div>
                  )}

                  {/* Action buttons */}
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={() => toggleFavorite(property.id)}
                      className={`p-2 rounded-full backdrop-blur-sm transition-all duration-300 ${
                        favorites.includes(property.id)
                          ? 'bg-red-500 text-white'
                          : 'bg-white/90 text-gray-700 hover:bg-white'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${favorites.includes(property.id) ? 'fill-current' : ''}`} />
                    </button>
                    <button className="p-2 rounded-full bg-white/90 backdrop-blur-sm text-gray-700 hover:bg-white transition-all duration-300">
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Price badge */}
                  <div className="absolute bottom-4 left-4 bg-gradient-to-r from-gray-900 to-gray-700 text-white px-4 py-2 rounded-full font-bold shadow-lg">
                    {property.price}
                  </div>

                  {/* Bottom accent line - animated on hover */}
                  <div
                    className="absolute bottom-0 left-0 h-1 transition-all duration-700 w-0 group-hover:w-full"
                    style={{ backgroundColor: filters[property.type]?.color }}
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex-grow flex flex-col">
                  {/* Name */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                    {property.name}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {property.description}
                  </p>

                  {/* Location */}
                  <div className="flex items-center gap-2 text-gray-600 mb-4">
                    <MapPin className="w-5 h-5 text-blue-500" />
                    <span className="font-medium">{property.location}</span>
                  </div>

                  {/* Specs */}
                  <div className="grid grid-cols-3 gap-4 mb-6 pt-4 border-t border-gray-200">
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
                      <span className="font-semibold text-gray-900 text-sm">
                        {property.sqft}
                      </span>
                    </div>
                  </div>

                  {/* Additional Info */}
                  <div className="flex gap-4 mb-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{property.yearBuilt}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="font-medium">Garage:</span>
                      <span className="font-semibold">{property.garage}</span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button className="w-full mt-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 hover:shadow-lg transform hover:scale-105">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
