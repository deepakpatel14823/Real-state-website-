import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import {
  MapPin, Bed, Bath, Ruler as Ruler2, Heart, Share2,
  Calendar, ArrowLeft, Home, Wifi, Car, Coffee, Home as HomeIcon,
  Star, ChevronLeft, ChevronRight, Phone, Mail, User
} from 'lucide-react';

// Simple reusable Image component with lazy loading & fallback
const Image = ({ src, alt, className, fill = false }) => {
  if (fill) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`${className} absolute inset-0 w-full h-full object-cover`}
      />
    );
  }
  return <img src={src} alt={alt} loading="lazy" className={className} />;
};

// ---------- Mock Properties (same as before) ----------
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
    yearBuilt: 2020,
    garage: 2,
    description: 'Modern luxury living in the heart of the city with stunning views and premium finishes.',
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
    yearBuilt: 2019,
    garage: 2,
    description: 'Perfect family home with spacious rooms and modern amenities in quiet neighborhood.',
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
    yearBuilt: 2021,
    garage: 3,
    description: 'Exclusive penthouse with panoramic city views and luxury finishes throughout.',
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
    yearBuilt: 2018,
    garage: 1,
    description: 'Stylish townhouse with modern amenities and beautiful river views.',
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
    yearBuilt: 2017,
    garage: 4,
    description: 'Luxurious Mediterranean-style villa with ocean views and private pool.',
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
    yearBuilt: 2020,
    garage: 1,
    description: 'Trendy loft in vibrant arts district with exposed brick and high ceilings.',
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
    yearBuilt: 2022,
    garage: 0,
    description: 'Efficient studio with amazing skyline views and modern design.',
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
    yearBuilt: 2019,
    garage: 2,
    description: 'Modern duplex with separate living units and private entrances.',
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
    yearBuilt: 2016,
    garage: 1,
    description: 'Charming cottage in peaceful countryside with beautiful garden.',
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
    yearBuilt: 2021,
    garage: 1,
    description: 'Beautiful beachfront condo with stunning ocean views and beach access.',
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
    yearBuilt: 2019,
    garage: 2,
    description: 'Secluded mountain retreat with breathtaking views and modern amenities.',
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
    yearBuilt: 2020,
    garage: 1,
    description: 'Modern apartment with city views and convenient metro access.',
  },
];

export default function PropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const property = properties.find(p => p.id === parseInt(id));
  const similarProperties = properties
    .filter(p => p.id !== property?.id && p.type === property?.type)
    .slice(0, 4);

  // Simulate multiple images for gallery – using the same image + placeholders
  const galleryImages = property
    ? [
        property.image,
        property.image?.replace('.jpg', '-2.jpg') || property.image, // fallback
        property.image?.replace('.jpg', '-3.jpg') || property.image,
      ].filter(Boolean)
    : [];

  // Fallback for images that might not exist – in a real app you'd have actual photos
  const safeGalleryImages = galleryImages.length ? galleryImages : [property?.image];

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % safeGalleryImages.length);
  };

  const prevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + safeGalleryImages.length) % safeGalleryImages.length);
  };

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
        <div className="bg-white p-10 rounded-3xl shadow-2xl text-center max-w-md mx-4">
          <HomeIcon className="w-20 h-20 text-gray-400 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Property Not Found</h1>
          <p className="text-gray-600 mb-8 text-lg">The property you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/')}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 rounded-xl font-semibold shadow-lg transition-all transform hover:scale-105"
          >
            ← Back to Properties
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Sticky top bar */}
      <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-lg border-b border-gray-200/60 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="flex items-center text-gray-700 hover:text-gray-900 font-medium transition-all group"
          >
            <ArrowLeft className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" />
            Back to Properties
          </button>
          <div className="flex gap-3">
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className={`flex items-center gap-2 px-5 py-2 rounded-full font-semibold transition-all shadow-sm ${
                isFavorite
                  ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-red-200'
                  : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
              {isFavorite ? 'Saved' : 'Save'}
            </button>
            <button className="flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 font-semibold transition-all shadow-sm">
              <Share2 className="w-4 h-4" />
              Share
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Gallery */}
        <div className="relative mb-12 rounded-3xl overflow-hidden shadow-2xl bg-gray-900/5">
          <div className="aspect-[16/9] md:aspect-[21/9] lg:aspect-[3/1] relative">
            {safeGalleryImages.map((img, idx) => (
              <div
                key={idx}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  idx === activeImageIndex ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <Image src={img} alt={`${property.name} - view ${idx + 1}`} fill />
              </div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

            {/* Navigation Arrows */}
            {safeGalleryImages.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg backdrop-blur-sm transition-all hover:scale-110"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg backdrop-blur-sm transition-all hover:scale-110"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            {/* Badges */}
            <div className="absolute top-6 left-6 flex flex-wrap gap-3">
              {property.featured && (
                <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-5 py-2 rounded-full text-sm font-bold shadow-lg backdrop-blur-sm">
                  ⭐ Featured
                </span>
              )}
              <span className="bg-black/70 backdrop-blur-sm text-white px-5 py-2 rounded-full text-sm font-bold shadow-lg">
                For Sale
              </span>
            </div>

            {/* Price */}
            <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm text-gray-900 px-6 py-3 rounded-full font-bold text-2xl shadow-xl">
              {property.price}
            </div>

            {/* Image counter */}
            {safeGalleryImages.length > 1 && (
              <div className="absolute bottom-6 right-6 bg-black/70 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                {activeImageIndex + 1} / {safeGalleryImages.length}
              </div>
            )}
          </div>
        </div>

        {/* Two column layout: Details & Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left: Property details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Title & Location */}
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex flex-wrap justify-between items-start gap-4">
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 mb-3">{property.name}</h1>
                  <div className="flex items-center text-gray-600 text-lg">
                    <MapPin className="w-6 h-6 mr-2 text-blue-500" />
                    <span>{property.location}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="font-semibold text-gray-800">4.9</span>
                  <span className="text-gray-600">(120 reviews)</span>
                </div>
              </div>
            </div>

            {/* Overview Stats */}
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Overview</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                  <div className="p-3 bg-blue-100 rounded-xl">
                    <Bed className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Bedrooms</p>
                    <p className="text-xl font-bold text-gray-900">{property.beds}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                  <div className="p-3 bg-green-100 rounded-xl">
                    <Bath className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Bathrooms</p>
                    <p className="text-xl font-bold text-gray-900">{property.baths}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                  <div className="p-3 bg-amber-100 rounded-xl">
                    <Ruler2 className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Sq Ft</p>
                    <p className="text-xl font-bold text-gray-900">{property.sqft.toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                  <div className="p-3 bg-purple-100 rounded-xl">
                    <Calendar className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Year Built</p>
                    <p className="text-xl font-bold text-gray-900">{property.yearBuilt}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Description</h2>
              <p className="text-gray-700 leading-relaxed text-lg">{property.description}</p>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { icon: Wifi, label: 'WiFi', available: true },
                  { icon: Car, label: 'Parking', available: property.garage > 0 },
                  { icon: Coffee, label: 'Coffee Bar', available: true },
                  { icon: Home, label: 'Pet Friendly', available: true },
                  { icon: HomeIcon, label: 'Gym', available: true },
                  { icon: MapPin, label: 'Near Transit', available: true },
                ].map(({ icon: Icon, label, available }) => (
                  <div
                    key={label}
                    className={`flex items-center gap-3 p-4 rounded-xl transition-colors ${
                      available ? 'bg-gray-50 text-gray-700' : 'bg-gray-100 text-gray-400'
                    }`}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <span className="font-medium">{label}</span>
                    {!available && <span className="text-xs ml-auto">Not available</span>}
                  </div>
                ))}
              </div>
            </div>

            {/* Location / Map */}
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Location</h2>
              <div className="bg-gray-200 rounded-2xl h-64 flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <MapPin className="w-12 h-12 mx-auto mb-2 text-blue-500" />
                  <p className="font-medium">{property.location}</p>
                  <p className="text-sm">Interactive map would be embedded here</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar: Agent & CTA */}
          <div className="lg:col-span-1 space-y-6">
            {/* Agent Card */}
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 sticky top-28">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-4 rounded-3xl text-white">
                  <User className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-gray-900">Sarah Johnson</h3>
                  <p className="text-gray-500">Licensed Real Estate Agent</p>
                </div>
              </div>
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3 text-gray-700">
                  <Phone className="w-5 h-5 text-blue-500" />
                  <span>(555) 123-4567</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <Mail className="w-5 h-5 text-blue-500" />
                  <span>sarah.j@example.com</span>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-6 rounded-xl shadow-lg transition-all transform hover:scale-[1.02]">
                  📅 Schedule Tour
                </button>
                <button className="w-full bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-bold py-4 px-6 rounded-xl transition-all">
                  💰 Make Offer
                </button>
              </div>
              <p className="text-xs text-gray-400 text-center mt-6">
                Listing ID: #{property.id} • Updated today
              </p>
            </div>
          </div>
        </div>

        {/* Similar Properties */}
        {similarProperties.length > 0 && (
          <div className="mt-16 pt-8 border-t border-gray-200">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Similar Properties</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {similarProperties.map((similar) => (
                <div
                  key={similar.id}
                  onClick={() => {
                    navigate(`/property/${similar.id}`);
                    window.scrollTo(0, 0);
                  }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all cursor-pointer overflow-hidden group"
                >
                  <div className="relative h-48">
                    <Image src={similar.image} alt={similar.name} fill />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full font-bold text-sm">
                      {similar.price}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-gray-900 mb-2">{similar.name}</h3>
                    <div className="flex items-center text-gray-600 text-sm mb-3">
                      <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
                      <span className="truncate">{similar.location}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-700">
                      <span>{similar.beds} beds</span>
                      <span>{similar.baths} baths</span>
                      <span>{similar.sqft} sqft</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 mt-20 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg">© 2025 RealEstate. All rights reserved.</p>
          <p className="text-sm mt-2">Your trusted partner in finding the perfect home.</p>
        </div>
      </footer>
    </div>
  );
}