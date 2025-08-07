import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Clock, Users, MapPin, ArrowRight } from 'lucide-react';

const FeaturedTours = () => {
  const tours = [
    {
      id: 'swiss-alps',
      title: "Swiss Alps Adventure",
      location: "Switzerland",
      duration: "7 Days",
      price: "$2,499",
      rating: 4.9,
      reviews: 127,
      image: "https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Experience the breathtaking beauty of the Swiss Alps with guided hiking tours and luxury accommodations."
    },
    {
      id: 'maldives-paradise',
      title: "Tropical Paradise Escape",
      location: "Maldives",
      duration: "5 Days",
      price: "$3,299",
      rating: 4.8,
      reviews: 89,
      image: "https://images.pexels.com/photos/1287460/pexels-photo-1287460.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Relax in overwater bungalows and explore pristine coral reefs in this tropical paradise."
    },
    {
      id: 'rome-discovery',
      title: "Ancient Rome Discovery",
      location: "Italy",
      duration: "6 Days",
      price: "$1,899",
      rating: 4.7,
      reviews: 203,
      image: "https://images.pexels.com/photos/532263/pexels-photo-532263.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Walk through history exploring the Colosseum, Vatican City, and hidden gems of the Eternal City."
    },
    {
      id: 'northern-lights',
      title: "Northern Lights Quest",
      location: "Iceland",
      duration: "8 Days",
      price: "$2,799",
      rating: 4.9,
      reviews: 156,
      image: "https://images.pexels.com/photos/1933316/pexels-photo-1933316.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Chase the magical Northern Lights while exploring glaciers, waterfalls, and geothermal wonders."
    },
    {
      id: 'kenya-safari',
      title: "Safari Adventure",
      location: "Kenya",
      duration: "10 Days",
      price: "$4,199",
      rating: 4.8,
      reviews: 92,
      image: "https://images.pexels.com/photos/631292/pexels-photo-631292.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Witness the Great Migration and encounter the Big Five in Kenya's world-renowned national parks."
    },
    {
      id: 'japan-cherry-blossom',
      title: "Cherry Blossom Journey",
      location: "Japan",
      duration: "9 Days",
      price: "$3,599",
      rating: 4.9,
      reviews: 178,
      image: "https://images.pexels.com/photos/2070033/pexels-photo-2070033.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Experience Japan's stunning cherry blossom season with visits to temples, gardens, and cultural sites."
    }
  ];

  return (
    <section id="tours" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Featured Tours
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover our most popular destinations and experiences, carefully selected for unforgettable adventures
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour, index) => (
            <motion.div
              key={tour.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 group"
            >
              <div className="relative overflow-hidden">
                <motion.img 
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  src={tour.image} 
                  alt={tour.title}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-bold text-gray-900 shadow-lg">
                  {tour.price}
                </div>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-center justify-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 text-white font-semibold"
                  >
                    View Details
                  </motion.div>
                </motion.div>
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
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {tour.title}
                </h3>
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
                      className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl"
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
  );
};

export default FeaturedTours;