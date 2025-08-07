import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Landmark, Users, Camera, Star, Clock, MapPin, ArrowRight } from 'lucide-react';

const CulturalExperiences = () => {
  const culturalTours = [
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
      highlights: ["Colosseum Tour", "Vatican Museums", "Local Cuisine", "Art Galleries"]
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
      highlights: ["Temple Visits", "Tea Ceremony", "Traditional Gardens", "Cultural Shows"]
    },
    {
      id: 'egypt-pharaohs',
      title: "Land of the Pharaohs",
      location: "Egypt",
      duration: "8 Days",
      price: 2299,
      rating: 4.6,
      reviews: 156,
      image: "https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Discover ancient Egyptian civilization with visits to pyramids, temples, and the Nile River.",
      highlights: ["Pyramid Tours", "Nile Cruise", "Museum Visits", "Archaeological Sites"]
    },
    {
      id: 'india-golden-triangle',
      title: "India Golden Triangle",
      location: "India",
      duration: "10 Days",
      price: 1799,
      rating: 4.5,
      reviews: 234,
      image: "https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Explore Delhi, Agra, and Jaipur to experience India's rich cultural heritage and stunning architecture.",
      highlights: ["Taj Mahal", "Red Fort", "Palace Tours", "Local Markets"]
    },
    {
      id: 'peru-inca-trail',
      title: "Inca Trail & Machu Picchu",
      location: "Peru",
      duration: "7 Days",
      price: 2199,
      rating: 4.8,
      reviews: 189,
      image: "https://images.pexels.com/photos/2356045/pexels-photo-2356045.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Follow the ancient Inca Trail to the mystical citadel of Machu Picchu and discover Andean culture.",
      highlights: ["Inca Trail Trek", "Machu Picchu", "Local Communities", "Andean Culture"]
    },
    {
      id: 'morocco-imperial-cities',
      title: "Morocco Imperial Cities",
      location: "Morocco",
      duration: "8 Days",
      price: 1699,
      rating: 4.4,
      reviews: 167,
      image: "https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Journey through Morocco's imperial cities and experience the magic of North African culture.",
      highlights: ["Medina Tours", "Sahara Desert", "Traditional Crafts", "Berber Culture"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 pt-20">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative py-20 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-amber-600/20 to-orange-600/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mb-6"
            >
              <Landmark className="h-10 w-10 text-white" />
            </motion.div>
            
            <motion.h1 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6"
            >
              Cultural Experiences
            </motion.h1>
            
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            >
              Immerse yourself in the rich tapestry of world cultures. From ancient civilizations to vibrant traditions, 
              discover the stories, art, and heritage that shape our world.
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
                icon: Landmark,
                title: "Historical Sites",
                description: "Visit UNESCO World Heritage sites and ancient monuments with expert historians as your guides."
              },
              {
                icon: Users,
                title: "Local Communities",
                description: "Connect with local communities and experience authentic traditions and customs firsthand."
              },
              {
                icon: Camera,
                title: "Cultural Immersion",
                description: "Participate in traditional ceremonies, workshops, and cultural activities for deep understanding."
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
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mb-4">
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Cultural Tours</h2>
            <p className="text-xl text-gray-600">Journey through time and discover world cultures</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {culturalTours.map((tour, index) => (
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
                      <span key={idx} className="px-3 py-1 bg-amber-100 text-amber-800 text-xs rounded-full">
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
                        className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-6 py-2 rounded-lg hover:from-amber-700 hover:to-orange-700 transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl"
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

export default CulturalExperiences;