import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Filter, Star, Clock, Users, MapPin, ArrowRight } from 'lucide-react';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [filteredTours, setFilteredTours] = useState<any[]>([]);
  const [sortBy, setSortBy] = useState('relevance');
  const [priceRange, setPriceRange] = useState('all');

  const allTours = [
    {
      id: 'swiss-alps',
      title: "Swiss Alps Adventure",
      location: "Switzerland",
      duration: "7 Days",
      price: 2499,
      rating: 4.9,
      reviews: 127,
      image: "https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Experience the breathtaking beauty of the Swiss Alps with guided hiking tours and luxury accommodations.",
      category: "adventure"
    },
    {
      id: 'maldives-paradise',
      title: "Tropical Paradise Escape",
      location: "Maldives",
      duration: "5 Days",
      price: 3299,
      rating: 4.8,
      reviews: 89,
      image: "https://images.pexels.com/photos/1287460/pexels-photo-1287460.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Relax in overwater bungalows and explore pristine coral reefs in this tropical paradise.",
      category: "luxury"
    },
    {
      id: 'rome-discovery',
      title: "Ancient Rome Discovery",
      location: "Italy",
      duration: "6 Days",
      price: 1899,
      rating: 4.7,
      reviews: 203,
      image: "https://images.pexels.com/photos/532263/pexels-photo-532263.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Walk through history exploring the Colosseum, Vatican City, and hidden gems of the Eternal City.",
      category: "cultural"
    },
    {
      id: 'northern-lights',
      title: "Northern Lights Quest",
      location: "Iceland",
      duration: "8 Days",
      price: 2799,
      rating: 4.9,
      reviews: 156,
      image: "https://images.pexels.com/photos/1933316/pexels-photo-1933316.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Chase the magical Northern Lights while exploring glaciers, waterfalls, and geothermal wonders.",
      category: "adventure"
    },
    {
      id: 'kenya-safari',
      title: "Safari Adventure",
      location: "Kenya",
      duration: "10 Days",
      price: 4199,
      rating: 4.8,
      reviews: 92,
      image: "https://images.pexels.com/photos/631292/pexels-photo-631292.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Witness the Great Migration and encounter the Big Five in Kenya's world-renowned national parks.",
      category: "wildlife"
    },
    {
      id: 'japan-cherry-blossom',
      title: "Cherry Blossom Journey",
      location: "Japan",
      duration: "9 Days",
      price: 3599,
      rating: 4.9,
      reviews: 178,
      image: "https://images.pexels.com/photos/2070033/pexels-photo-2070033.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Experience Japan's stunning cherry blossom season with visits to temples, gardens, and cultural sites.",
      category: "cultural"
    },
    {
      id: 'family-disney',
      title: "Disney World Family Magic",
      location: "Florida, USA",
      duration: "5 Days",
      price: 1599,
      rating: 4.6,
      reviews: 245,
      image: "https://images.pexels.com/photos/1796730/pexels-photo-1796730.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Create magical memories with your family at the most magical place on earth.",
      category: "family"
    },
    {
      id: 'luxury-yacht',
      title: "Mediterranean Yacht Charter",
      location: "Mediterranean",
      duration: "12 Days",
      price: 8999,
      rating: 4.9,
      reviews: 67,
      image: "https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Sail the Mediterranean in luxury with private yacht charter and exclusive experiences.",
      category: "luxury"
    }
  ];

  useEffect(() => {
    let filtered = allTours;

    // Filter by search query
    if (query) {
      filtered = filtered.filter(tour =>
        tour.title.toLowerCase().includes(query.toLowerCase()) ||
        tour.location.toLowerCase().includes(query.toLowerCase()) ||
        tour.description.toLowerCase().includes(query.toLowerCase()) ||
        tour.category.toLowerCase().includes(query.toLowerCase())
      );
    }

    // Filter by price range
    if (priceRange !== 'all') {
      switch (priceRange) {
        case 'under-2000':
          filtered = filtered.filter(tour => tour.price < 2000);
          break;
        case '2000-4000':
          filtered = filtered.filter(tour => tour.price >= 2000 && tour.price <= 4000);
          break;
        case 'over-4000':
          filtered = filtered.filter(tour => tour.price > 4000);
          break;
      }
    }

    // Sort results
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'duration':
        filtered.sort((a, b) => parseInt(a.duration) - parseInt(b.duration));
        break;
      default:
        // Keep original order for relevance
        break;
    }

    setFilteredTours(filtered);
  }, [query, sortBy, priceRange]);

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Search Results
            {query && <span className="text-blue-600"> for "{query}"</span>}
          </h1>
          <p className="text-gray-600">
            Found {filteredTours.length} tour{filteredTours.length !== 1 ? 's' : ''}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <div className="flex items-center mb-6">
                <Filter className="h-5 w-5 text-blue-600 mr-2" />
                <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sort By
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="relevance">Relevance</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                    <option value="duration">Duration</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price Range
                  </label>
                  <select
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Prices</option>
                    <option value="under-2000">Under $2,000</option>
                    <option value="2000-4000">$2,000 - $4,000</option>
                    <option value="over-4000">Over $4,000</option>
                  </select>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Results */}
          <div className="lg:col-span-3">
            {filteredTours.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-center py-12"
              >
                <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No tours found</h3>
                <p className="text-gray-600 mb-6">
                  Try adjusting your search criteria or browse our featured tours.
                </p>
                <Link
                  to="/"
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
                >
                  Browse All Tours
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredTours.map((tour, index) => (
                  <motion.div
                    key={tour.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500"
                  >
                    <div className="relative overflow-hidden">
                      <img 
                        src={tour.image} 
                        alt={tour.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-bold text-gray-900 shadow-lg">
                        ${tour.price.toLocaleString()}
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{tour.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="text-sm text-gray-600">{tour.rating} ({tour.reviews})</span>
                        </div>
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{tour.title}</h3>
                      <p className="text-gray-600 mb-4 line-clamp-2">{tour.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{tour.duration}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Users className="h-4 w-4" />
                            <span>Small Group</span>
                          </div>
                        </div>
                        
                        <Link to={`/book/${tour.id}`}>
                          <motion.button 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center space-x-2 text-sm"
                          >
                            <span>Book Now</span>
                            <ArrowRight className="h-4 w-4" />
                          </motion.button>
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;