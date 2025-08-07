import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Crown, Sparkles, Wine, Star, Clock, Users, MapPin, ArrowRight } from 'lucide-react';

const LuxuryTravel = () => {
  const luxuryTours = [
    {
      id: 'maldives-paradise',
      title: "Maldives Overwater Villa Escape",
      location: "Maldives",
      duration: "5 Days",
      price: 3299,
      rating: 4.8,
      reviews: 89,
      image: "https://images.pexels.com/photos/1287460/pexels-photo-1287460.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Relax in overwater bungalows and explore pristine coral reefs in this tropical paradise.",
      highlights: ["Overwater Villa", "Private Butler", "Spa Treatments", "Fine Dining"]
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
      highlights: ["Private Yacht", "Michelin Dining", "Exclusive Ports", "Personal Crew"]
    },
    {
      id: 'dubai-luxury',
      title: "Dubai Ultimate Luxury",
      location: "Dubai, UAE",
      duration: "6 Days",
      price: 4599,
      rating: 4.7,
      reviews: 123,
      image: "https://images.pexels.com/photos/1738986/pexels-photo-1738986.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Experience Dubai's opulence with luxury hotels, private tours, and exclusive experiences.",
      highlights: ["7-Star Hotels", "Private Shopping", "Helicopter Tours", "Desert Glamping"]
    },
    {
      id: 'paris-luxury',
      title: "Paris Haute Couture Experience",
      location: "Paris, France",
      duration: "4 Days",
      price: 3799,
      rating: 4.8,
      reviews: 156,
      image: "https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Immerse yourself in Parisian luxury with haute couture, fine dining, and exclusive access.",
      highlights: ["Fashion Shows", "Michelin Stars", "Private Museums", "Luxury Shopping"]
    },
    {
      id: 'japan-luxury-ryokan',
      title: "Japan Luxury Ryokan Journey",
      location: "Japan",
      duration: "8 Days",
      price: 5299,
      rating: 4.9,
      reviews: 78,
      image: "https://images.pexels.com/photos/2070033/pexels-photo-2070033.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Experience traditional Japanese luxury in exclusive ryokans with kaiseki dining and hot springs.",
      highlights: ["Luxury Ryokans", "Kaiseki Cuisine", "Private Onsen", "Tea Ceremonies"]
    },
    {
      id: 'african-luxury-safari',
      title: "African Luxury Safari",
      location: "Tanzania",
      duration: "10 Days",
      price: 7899,
      rating: 4.9,
      reviews: 94,
      image: "https://images.pexels.com/photos/1670732/pexels-photo-1670732.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Experience the ultimate African safari in luxury tented camps with world-class service.",
      highlights: ["Luxury Camps", "Private Guides", "Gourmet Dining", "Spa Services"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 pt-20">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative py-20 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mb-6"
            >
              <Crown className="h-10 w-10 text-white" />
            </motion.div>
            
            <motion.h1 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6"
            >
              Luxury Travel
            </motion.h1>
            
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            >
              Indulge in the finest travel experiences with our luxury collection. From private jets to exclusive resorts, 
              every detail is crafted to exceed your expectations and create unforgettable memories.
            </motion.p>
          </div>
        </div>
      </motion.section>

      {/* Features */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Crown,
                title: "VIP Treatment",
                description: "Enjoy exclusive access, private transfers, and personalized service throughout your journey."
              },
              {
                icon: Sparkles,
                title: "Premium Accommodations",
                description: "Stay in the world's finest hotels, resorts, and unique luxury properties."
              },
              {
                icon: Wine,
                title: "Gourmet Experiences",
                description: "Savor Michelin-starred dining and exclusive culinary experiences with renowned chefs."
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8 + index * 0.2, duration: 0.6 }}
                whileHover={{ y: -5 }}
                className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mb-4">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tours Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Luxury Tours</h2>
            <p className="text-xl text-gray-600">Experience the pinnacle of luxury travel</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {luxuryTours.map((tour, index) => (
              <motion.div
                key={tour.id}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.6 + index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={tour.image} 
                    alt={tour.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-bold text-gray-900 shadow-lg">
                    ${tour.price.toLocaleString()}
                  </div>
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    LUXURY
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
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{tour.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{tour.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {tour.highlights.slice(0, 2).map((highlight, idx) => (
                      <span key={idx} className="px-3 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">
                        {highlight}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{tour.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>Private</span>
                      </div>
                    </div>
                    
                    <Link to={`/book/${tour.id}`}>
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl"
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
        </div>
      </section>
    </div>
  );
};

export default LuxuryTravel;