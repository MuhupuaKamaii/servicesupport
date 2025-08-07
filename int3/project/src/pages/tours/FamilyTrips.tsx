import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Baby, Gamepad2, Star, Clock, Users, MapPin, ArrowRight } from 'lucide-react';

const FamilyTrips = () => {
  const familyTours = [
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
      highlights: ["Theme Parks", "Character Dining", "Family Suites", "Fast Pass Access"]
    },
    {
      id: 'costa-rica-family',
      title: "Costa Rica Family Adventure",
      location: "Costa Rica",
      duration: "8 Days",
      price: 2299,
      rating: 4.7,
      reviews: 178,
      image: "https://images.pexels.com/photos/1903702/pexels-photo-1903702.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Discover Costa Rica's wildlife and adventure activities perfect for families with children.",
      highlights: ["Wildlife Tours", "Zip-lining", "Beach Time", "Educational Activities"]
    },
    {
      id: 'iceland-family',
      title: "Iceland Family Discovery",
      location: "Iceland",
      duration: "7 Days",
      price: 2799,
      rating: 4.5,
      reviews: 134,
      image: "https://images.pexels.com/photos/1933316/pexels-photo-1933316.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Explore Iceland's natural wonders with family-friendly activities and comfortable accommodations.",
      highlights: ["Geysers & Waterfalls", "Blue Lagoon", "Whale Watching", "Family Hotels"]
    },
    {
      id: 'australia-family',
      title: "Australia Family Explorer",
      location: "Australia",
      duration: "12 Days",
      price: 3899,
      rating: 4.8,
      reviews: 156,
      image: "https://images.pexels.com/photos/1006293/pexels-photo-1006293.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Discover Australia's unique wildlife and stunning landscapes on this family-friendly adventure.",
      highlights: ["Sydney Opera House", "Great Barrier Reef", "Kangaroo Island", "Family Activities"]
    },
    {
      id: 'japan-family',
      title: "Japan Family Cultural Journey",
      location: "Japan",
      duration: "10 Days",
      price: 3299,
      rating: 4.6,
      reviews: 189,
      image: "https://images.pexels.com/photos/2070033/pexels-photo-2070033.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Experience Japanese culture with family-friendly activities, theme parks, and cultural sites.",
      highlights: ["Tokyo Disneyland", "Cultural Workshops", "Bullet Trains", "Family Ryokans"]
    },
    {
      id: 'italy-family',
      title: "Italy Family Heritage Tour",
      location: "Italy",
      duration: "9 Days",
      price: 2599,
      rating: 4.4,
      reviews: 167,
      image: "https://images.pexels.com/photos/532263/pexels-photo-532263.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Explore Italy's rich history and culture with engaging activities designed for families.",
      highlights: ["Colosseum Tours", "Pizza Making", "Gondola Rides", "Interactive Museums"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-blue-50 pt-20">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative py-20 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-pink-600/20 to-blue-600/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-pink-500 to-blue-500 rounded-full mb-6"
            >
              <Heart className="h-10 w-10 text-white" />
            </motion.div>
            
            <motion.h1 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6"
            >
              Family Trips
            </motion.h1>
            
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            >
              Create lasting memories with your loved ones on our family-friendly adventures. 
              Specially designed tours that entertain, educate, and inspire travelers of all ages.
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
                icon: Heart,
                title: "Family-Friendly",
                description: "All activities and accommodations are carefully selected to ensure comfort for all family members."
              },
              {
                icon: Baby,
                title: "Kid-Safe Adventures",
                description: "Age-appropriate activities with safety as our top priority, suitable for children of all ages."
              },
              {
                icon: Gamepad2,
                title: "Educational Fun",
                description: "Learning experiences disguised as fun activities that engage and inspire young minds."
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
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-pink-500 to-blue-500 rounded-full mb-4">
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Family Tours</h2>
            <p className="text-xl text-gray-600">Adventures the whole family will love</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {familyTours.map((tour, index) => (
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
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-pink-500 to-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    FAMILY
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
                      <span key={idx} className="px-3 py-1 bg-pink-100 text-pink-800 text-xs rounded-full">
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
                        <span>Family</span>
                      </div>
                    </div>
                    
                    <Link to={`/book/${tour.id}`}>
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-gradient-to-r from-pink-600 to-blue-600 text-white px-6 py-2 rounded-lg hover:from-pink-700 hover:to-blue-700 transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl"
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

export default FamilyTrips;