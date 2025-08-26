import React, { useState, useEffect } from 'react';
import { Search, MapPin, Star, Heart, User, Menu, ChevronLeft, ChevronRight, Home } from 'lucide-react';

// Mock API for properties with images
const mockProperties = [
  {
    id: 1,
    title: "Stunning Beachfront Villa",
    location: "Malibu, California",
    price: 450,
    rating: 4.9,
    reviews: 127,
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&h=600&fit=crop"
    ],
    type: "Entire villa",
    guests: 8,
    bedrooms: 4,
    bathrooms: 3,
    amenities: ["WiFi", "Pool", "Kitchen", "Parking", "Beach access"],
    host: "Sarah",
    description: "Wake up to stunning ocean views in this luxurious beachfront villa."
  },
  {
    id: 2,
    title: "Cozy Mountain Cabin",
    location: "Aspen, Colorado",
    price: 280,
    rating: 4.8,
    reviews: 89,
    images: [
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop"
    ],
    type: "Entire cabin",
    guests: 6,
    bedrooms: 3,
    bathrooms: 2,
    amenities: ["WiFi", "Fireplace", "Kitchen", "Hot tub", "Ski nearby"],
    host: "Mike",
    description: "Perfect mountain retreat with cozy interiors and stunning views."
  },
  {
    id: 3,
    title: "Modern Downtown Loft",
    location: "New York, NY",
    price: 320,
    rating: 4.7,
    reviews: 203,
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&h=600&fit=crop"
    ],
    type: "Entire loft",
    guests: 4,
    bedrooms: 2,
    bathrooms: 2,
    amenities: ["WiFi", "Kitchen", "Workspace", "Gym", "Rooftop access"],
    host: "Emma",
    description: "Sleek modern loft in the heart of Manhattan with city views."
  },
  {
    id: 4,
    title: "Charming Countryside Cottage",
    location: "Tuscany, Italy",
    price: 195,
    rating: 4.9,
    reviews: 156,
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1520637836862-4d197d17c89a?w=800&h=600&fit=crop"
    ],
    type: "Entire cottage",
    guests: 4,
    bedrooms: 2,
    bathrooms: 1,
    amenities: ["WiFi", "Garden", "Kitchen", "Wine cellar", "Vineyard tours"],
    host: "Marco",
    description: "Experience authentic Italian countryside living in this charming cottage."
  },
  {
    id: 5,
    title: "Luxury Penthouse Suite",
    location: "Miami, Florida",
    price: 580,
    rating: 4.8,
    reviews: 94,
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&h=600&fit=crop"
    ],
    type: "Entire penthouse",
    guests: 6,
    bedrooms: 3,
    bathrooms: 3,
    amenities: ["WiFi", "Pool", "Kitchen", "Ocean view", "Gym"],
    host: "Carlos",
    description: "Stunning penthouse with panoramic ocean views and modern luxury."
  },
  {
    id: 6,
    title: "Historic Brownstone",
    location: "Boston, Massachusetts",
    price: 240,
    rating: 4.6,
    reviews: 178,
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop"
    ],
    type: "Entire house",
    guests: 7,
    bedrooms: 3,
    bathrooms: 2,
    amenities: ["WiFi", "Kitchen", "Fireplace", "Garden", "Historic charm"],
    host: "Jennifer",
    description: "Beautiful historic brownstone in the heart of Boston's Back Bay."
  },
  {
    id: 7,
    title: "Desert Oasis Villa",
    location: "Scottsdale, Arizona",
    price: 380,
    rating: 4.9,
    reviews: 67,
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&h=600&fit=crop"
    ],
    type: "Entire villa",
    guests: 10,
    bedrooms: 5,
    bathrooms: 4,
    amenities: ["WiFi", "Pool", "Kitchen", "Desert view", "Spa"],
    host: "Diego",
    description: "Luxurious desert villa with private pool and mountain views."
  },
  {
    id: 8,
    title: "Lakefront Log Cabin",
    location: "Lake Tahoe, California",
    price: 220,
    rating: 4.7,
    reviews: 112,
    images: [
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?w=800&h=600&fit=crop"
    ],
    type: "Entire cabin",
    guests: 8,
    bedrooms: 4,
    bathrooms: 2,
    amenities: ["WiFi", "Kitchen", "Fireplace", "Lake access", "Hot tub"],
    host: "Rachel",
    description: "Rustic log cabin directly on Lake Tahoe with private dock."
  },
  {
    id: 9,
    title: "Urban Studio Apartment",
    location: "Seattle, Washington",
    price: 150,
    rating: 4.5,
    reviews: 89,
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop"
    ],
    type: "Entire studio",
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    amenities: ["WiFi", "Kitchen", "Workspace", "City view", "Modern"],
    host: "Alex",
    description: "Compact but stylish studio in downtown Seattle with city views."
  },
  {
    id: 10,
    title: "Vineyard Estate",
    location: "Napa Valley, California",
    price: 650,
    rating: 5.0,
    reviews: 45,
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1520637836862-4d197d17c89a?w=800&h=600&fit=crop"
    ],
    type: "Entire estate",
    guests: 12,
    bedrooms: 6,
    bathrooms: 5,
    amenities: ["WiFi", "Pool", "Kitchen", "Wine cellar", "Vineyard tours"],
    host: "Victoria",
    description: "Exclusive vineyard estate with private wine tastings and tours."
  },
  {
    id: 11,
    title: "Tropical Beach House",
    location: "Maui, Hawaii",
    price: 520,
    rating: 4.8,
    reviews: 134,
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop"
    ],
    type: "Entire house",
    guests: 8,
    bedrooms: 4,
    bathrooms: 3,
    amenities: ["WiFi", "Kitchen", "Beach access", "Snorkel gear", "Outdoor shower"],
    host: "Kai",
    description: "Paradise found! Beachfront house with direct access to pristine beach."
  },
  {
    id: 12,
    title: "Mountain View Chalet",
    location: "Jackson Hole, Wyoming",
    price: 340,
    rating: 4.6,
    reviews: 78,
    images: [
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?w=800&h=600&fit=crop"
    ],
    type: "Entire chalet",
    guests: 6,
    bedrooms: 3,
    bathrooms: 2,
    amenities: ["WiFi", "Kitchen", "Fireplace", "Ski nearby", "Mountain view"],
    host: "Tyler",
    description: "Cozy chalet with breathtaking mountain views and ski-in access."
  }
];

// Property API functions
const propertyAPI = {
  getAllProperties: () => Promise.resolve(mockProperties),
  getPropertyById: (id) => Promise.resolve(mockProperties.find(p => p.id === parseInt(id))),
  searchProperties: (query) => {
    const filtered = mockProperties.filter(property => 
      property.title.toLowerCase().includes(query.toLowerCase()) ||
      property.location.toLowerCase().includes(query.toLowerCase()) ||
      property.type.toLowerCase().includes(query.toLowerCase())
    );
    return Promise.resolve(filtered);
  },
  getImagesByPropertyId: (id) => {
    const property = mockProperties.find(p => p.id === parseInt(id));
    return Promise.resolve(property ? property.images : []);
  }
};

const App = () => {
  const [properties, setProperties] = useState([]);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentView, setCurrentView] = useState('home');
  const [favorites, setFavorites] = useState(new Set());
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [showBookingModal, setShowBookingModal] = useState(false);

  useEffect(() => {
    loadProperties();
  }, []);

  const loadProperties = async () => {
    try {
      const data = await propertyAPI.getAllProperties();
      setProperties(data);
    } catch (error) {
      console.error('Error loading properties:', error);
    }
  };

  const handleSearch = async () => {
    if (searchQuery.trim()) {
      const results = await propertyAPI.searchProperties(searchQuery);
      setProperties(results);
    } else {
      loadProperties();
    }
  };

  const toggleFavorite = (propertyId) => {
    const newFavorites = new Set(favorites);
    if (favorites.has(propertyId)) {
      newFavorites.delete(propertyId);
    } else {
      newFavorites.add(propertyId);
    }
    setFavorites(newFavorites);
  };

  const nextImage = () => {
    if (selectedProperty) {
      setCurrentImageIndex((prev) => 
        prev === selectedProperty.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedProperty) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? selectedProperty.images.length - 1 : prev - 1
      );
    }
  };

  const calculateTotalPrice = () => {
    if (!selectedProperty || !checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return nights * selectedProperty.price;
  };

  const handleBooking = () => {
    if (!checkIn || !checkOut) {
      alert('Please select check-in and check-out dates');
      return;
    }
    setShowBookingModal(true);
  };

  const confirmBooking = () => {
    alert(`Booking confirmed for ${selectedProperty.title}!\nDates: ${checkIn} to ${checkOut}\nGuests: ${guests}\nTotal: $${calculateTotalPrice()}`);
    setShowBookingModal(false);
    setCurrentView('home');
    setSelectedProperty(null);
  };

  const Header = () => (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div 
            className="flex items-center cursor-pointer"
            onClick={() => {
              setCurrentView('home');
              setSelectedProperty(null);
              loadProperties();
            }}
          >
            <Home className="h-8 w-8 text-red-500 mr-2" />
            <span className="text-xl font-bold text-red-500">Airbnb Clone</span>
          </div>
          
          {currentView === 'home' && (
            <div className="flex-1 max-w-2xl mx-8">
              <div className="flex items-center bg-white border rounded-full shadow-sm hover:shadow-md transition-shadow">
                <input
                  type="text"
                  placeholder="Search destinations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  className="flex-1 px-6 py-3 rounded-l-full border-none outline-none"
                />
                <button 
                  onClick={handleSearch}
                  className="p-3 bg-red-500 hover:bg-red-600 rounded-full text-white mr-1 transition-colors"
                >
                  <Search className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
          
          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <User className="h-6 w-6" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );

  const PropertyCard = ({ property }) => (
    <div 
      className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow cursor-pointer overflow-hidden transform hover:-translate-y-1"
      onClick={() => {
        setSelectedProperty(property);
        setCurrentView('details');
        setCurrentImageIndex(0);
      }}
    >
      <div className="relative">
        <img 
          src={property.images[0]} 
          alt={property.title}
          className="w-full h-64 object-cover"
        />
        <button 
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(property.id);
          }}
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
        >
          <Heart className={`h-5 w-5 ${favorites.has(property.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
        </button>
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-gray-900 truncate flex-1">{property.title}</h3>
          <div className="flex items-center ml-2">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium ml-1">{property.rating}</span>
          </div>
        </div>
        
        <div className="flex items-center text-gray-600 mb-2">
          <MapPin className="h-4 w-4 mr-1" />
          <span className="text-sm">{property.location}</span>
        </div>
        
        <p className="text-sm text-gray-600 mb-3">{property.type} • {property.guests} guests</p>
        
        <div className="flex justify-between items-center">
          <div>
            <span className="text-lg font-semibold">${property.price}</span>
            <span className="text-gray-600 text-sm ml-1">/ night</span>
          </div>
          <span className="text-sm text-gray-600">{property.reviews} reviews</span>
        </div>
      </div>
    </div>
  );

  const PropertyDetails = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button 
        onClick={() => setCurrentView('home')}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
      >
        <ChevronLeft className="h-5 w-5 mr-1" />
        Back to listings
      </button>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <div className="relative mb-6">
            <img 
              src={selectedProperty.images[currentImageIndex]} 
              alt={selectedProperty.title}
              className="w-full h-96 object-cover rounded-xl"
            />
            {selectedProperty.images.length > 1 && (
              <>
                <button 
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white rounded-full shadow-md hover:shadow-lg"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button 
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white rounded-full shadow-md hover:shadow-lg"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                  {selectedProperty.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-3 h-3 rounded-full transition-colors ${index === currentImageIndex ? 'bg-white' : 'bg-white/50'}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{selectedProperty.title}</h1>
          
          <div className="flex items-center space-x-4 mb-6">
            <div className="flex items-center">
              <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              <span className="ml-1 font-medium">{selectedProperty.rating}</span>
              <span className="ml-1 text-gray-600">({selectedProperty.reviews} reviews)</span>
            </div>
            <div className="flex items-center text-gray-600">
              <MapPin className="h-5 w-5 mr-1" />
              {selectedProperty.location}
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 mb-6 p-4 border rounded-xl">
            <div className="text-center">
              <div className="font-semibold">{selectedProperty.guests}</div>
              <div className="text-sm text-gray-600">Guests</div>
            </div>
            <div className="text-center">
              <div className="font-semibold">{selectedProperty.bedrooms}</div>
              <div className="text-sm text-gray-600">Bedrooms</div>
            </div>
            <div className="text-center">
              <div className="font-semibold">{selectedProperty.bathrooms}</div>
              <div className="text-sm text-gray-600">Bathrooms</div>
            </div>
          </div>
          
          <div className="mb-6">
            <h3 className="font-semibold mb-3">About this place</h3>
            <p className="text-gray-600 mb-4">{selectedProperty.description}</p>
            
            <h4 className="font-medium mb-2">Amenities</h4>
            <div className="flex flex-wrap gap-2">
              {selectedProperty.amenities.map((amenity, index) => (
                <span key={index} className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                  {amenity}
                </span>
              ))}
            </div>
          </div>
          
          <div className="border-t pt-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center mr-4">
                <User className="h-6 w-6 text-gray-600" />
              </div>
              <div>
                <div className="font-semibold">Hosted by {selectedProperty.host}</div>
                <div className="text-sm text-gray-600">Superhost</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="lg:pl-8">
          <div className="bg-white border rounded-xl p-6 shadow-sm sticky top-24">
            <div className="flex items-baseline mb-6">
              <span className="text-3xl font-bold">${selectedProperty.price}</span>
              <span className="text-gray-600 ml-2">/ night</span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Check-in</label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Check-out</label>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                />
              </div>
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Guests</label>
              <select
                value={guests}
                onChange={(e) => setGuests(parseInt(e.target.value))}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                {[...Array(selectedProperty.guests)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>{i + 1} guest{i > 0 ? 's' : ''}</option>
                ))}
              </select>
            </div>
            
            {checkIn && checkOut && (
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span>Total for {Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24))} nights</span>
                  <span className="font-bold">${calculateTotalPrice()}</span>
                </div>
              </div>
            )}
            
            <button 
              onClick={handleBooking}
              className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-4 rounded-lg transition-colors"
            >
              Reserve
            </button>
            
            <p className="text-center text-sm text-gray-600 mt-3">
              You won't be charged yet
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const BookingModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="bg-white p-8 rounded-xl max-w-md w-full mx-4">
        <h2 className="text-2xl font-bold mb-6">Confirm your reservation</h2>
        
        <div className="space-y-4 mb-6">
          <div className="flex justify-between">
            <span>Property:</span>
            <span className="font-medium">{selectedProperty.title}</span>
          </div>
          <div className="flex justify-between">
            <span>Check-in:</span>
            <span>{checkIn}</span>
          </div>
          <div className="flex justify-between">
            <span>Check-out:</span>
            <span>{checkOut}</span>
          </div>
          <div className="flex justify-between">
            <span>Guests:</span>
            <span>{guests}</span>
          </div>
          <div className="flex justify-between border-t pt-4 font-bold">
            <span>Total:</span>
            <span>${calculateTotalPrice()}</span>
          </div>
        </div>
        
        <div className="flex space-x-4">
          <button
            onClick={() => setShowBookingModal(false)}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={confirmBooking}
            className="flex-1 px-4 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600"
          >
            Confirm Booking
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {currentView === 'home' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {properties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
          
          {properties.length === 0 && (
            <div className="text-center py-12">
              <h3 className="text-lg font-medium text-gray-900 mb-2">No properties found</h3>
              <p className="text-gray-600">Try adjusting your search criteria</p>
            </div>
          )}
        </main>
      )}
      
      {currentView === 'details' && selectedProperty && <PropertyDetails />}
      
      {showBookingModal && <BookingModal />}
    </div>
  );
};

export default App;