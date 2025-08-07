import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mountain, Compass, Camera, Star, Clock, Users, MapPin, ArrowRight } from 'lucide-react';

const AdventureTours = () => {
  const adventureTours = [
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
      highlights: ["Mountain Hiking", "Cable Car Rides", "Alpine Villages", "Photography Tours"]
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
      highlights: ["Aurora Hunting", "Glacier Hiking", "Waterfall Tours", "Hot Springs"]
    },
    {
      id: 'patagonia-trek',
      title: "Patagonia Wilderness Trek",
      location: "Chile & Argentina",
      duration: "12 Days",
      price: 3899,
      rating: 4.8,
      reviews: 89,
      image: "https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Explore the untamed wilderness of Patagonia with challenging treks and stunning landscapes.",
      highlights: ["Multi-day Trekking", "Wildlife Spotting", "Camping", "Mountain Climbing"]
    },
    {
      id: 'nepal-everest',
      title: "Everest Base Camp Trek",
      location: "Nepal",
      duration: "14 Days",
      price: 2299,
      rating: 4.7,
      reviews: 203,
      image: "https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Journey to the base of the world's highest peak through the stunning Himalayas.",
      highlights: ["High Altitude Trekking", "Sherpa Culture", "Mountain Views", "Tea House Stays"]
    },
    {
      id: 'new-zealand-adventure',
      title: "New Zealand Extreme Adventure",
      location: "New Zealand",
      duration: "10 Days",
      price: 3299,
      rating: 4.8,
      reviews: 167,
      image: "https://images.pexels.com/photos/1006293/pexels-photo-1006293.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Experience the ultimate adventure playground with bungee jumping, skydiving, and more.",
      highlights: ["Bungee Jumping", "Skydiving", "White Water Rafting", "Scenic Flights"]
    },
    {
      id: 'costa-rica-adventure',
      title: "Costa Rica Adventure",
      location: "Costa Rica",
      duration: "9 Days",
      price: 1899,
      rating: 4.6,
      reviews: 134,
      image: "https://images.pexels.com/photos/1903702/pexels-photo-1903702.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Discover Costa Rica's incredible biodiversity through zip-lining, hiking, and wildlife tours.",
      highlights: ["Zip-lining", "Wildlife Tours", "Volcano Hiking", "Beach Time"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 pt-20">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative py-20 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-blue-600/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mb-6"
            >
              <Mountain className="h-10 w-10 text-white" />
            </motion.div>
            
            <motion.h1 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6"
            >
              Adventure Tours
            </motion.h1>
            
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            >
              Push your limits and discover the world's most thrilling destinations. From mountain peaks to wild landscapes, 
              our adventure tours offer unforgettable experiences for the bold at heart.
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
                icon: Mountain,
                title: "Expert Guides",
                description: "Professional mountain guides and adventure experts ensure your safety and maximize your experience."
              },
              {
                icon: Compass,
                title: "Unique Routes",
                description: "Discover hidden trails and off-the-beaten-path destinations that most travelers never see."
              },
              {
                icon: Camera,
                title: "Photo Opportunities",
                description: "Capture stunning landscapes and wildlife with guidance from professional photographers."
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
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mb-4">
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Adventure Tours</h2>
            <p className="text-xl text-gray-600">Choose your next adrenaline-pumping adventure</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {adventureTours.map((tour, index) => (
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
                      <span key={idx} className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded-full">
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
                        <span>Small Group</span>
                      </div>
                    </div>
                    
                    <Link to={`/book/${tour.id}`}>
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-6 py-2 rounded-lg hover:from-green-700 hover:to-blue-700 transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl"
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

export default AdventureTours;