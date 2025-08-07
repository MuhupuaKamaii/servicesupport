import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Binary as Binoculars, Camera, TreePine, Star, Clock, Users, MapPin, ArrowRight } from 'lucide-react';

const WildlifeSafaris = () => {
  const safariTours = [
    {
      id: 'kenya-safari',
      title: "Kenya Big Five Safari",
      location: "Kenya",
      duration: "10 Days",
      price: 4199,
      rating: 4.8,
      reviews: 92,
      image: "https://images.pexels.com/photos/631292/pexels-photo-631292.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Witness the Great Migration and encounter the Big Five in Kenya's world-renowned national parks.",
      highlights: ["Big Five Spotting", "Great Migration", "Masai Culture", "Game Drives"]
    },
    {
      id: 'tanzania-serengeti',
      title: "Serengeti & Ngorongoro Safari",
      location: "Tanzania",
      duration: "8 Days",
      price: 3799,
      rating: 4.9,
      reviews: 134,
      image: "https://images.pexels.com/photos/1670732/pexels-photo-1670732.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Experience the endless plains of Serengeti and the wildlife-rich Ngorongoro Crater.",
      highlights: ["Serengeti Plains", "Ngorongoro Crater", "Wildlife Photography", "Luxury Lodges"]
    },
    {
      id: 'botswana-okavango',
      title: "Okavango Delta Adventure",
      location: "Botswana",
      duration: "7 Days",
      price: 5299,
      rating: 4.9,
      reviews: 78,
      image: "https://images.pexels.com/photos/1670766/pexels-photo-1670766.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Explore the pristine Okavango Delta by mokoro and discover incredible wildlife diversity.",
      highlights: ["Mokoro Excursions", "Water Safari", "Bird Watching", "Remote Camps"]
    },
    {
      id: 'south-africa-kruger',
      title: "Kruger National Park Safari",
      location: "South Africa",
      duration: "6 Days",
      price: 2899,
      rating: 4.7,
      reviews: 156,
      image: "https://images.pexels.com/photos/1670771/pexels-photo-1670771.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Discover South Africa's flagship national park with excellent Big Five viewing opportunities.",
      highlights: ["Big Five", "Bush Walks", "Night Drives", "Luxury Safari Lodges"]
    },
    {
      id: 'namibia-desert-safari',
      title: "Namibian Desert Safari",
      location: "Namibia",
      duration: "9 Days",
      price: 3499,
      rating: 4.6,
      reviews: 89,
      image: "https://images.pexels.com/photos/1670774/pexels-photo-1670774.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Experience the unique desert-adapted wildlife and stunning landscapes of Namibia.",
      highlights: ["Desert Elephants", "Sand Dunes", "Skeleton Coast", "Himba Culture"]
    },
    {
      id: 'uganda-gorilla-trek',
      title: "Uganda Gorilla Trekking",
      location: "Uganda",
      duration: "5 Days",
      price: 4899,
      rating: 4.8,
      reviews: 67,
      image: "https://images.pexels.com/photos/1670778/pexels-photo-1670778.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Trek through misty forests to encounter mountain gorillas in their natural habitat.",
      highlights: ["Gorilla Trekking", "Primate Watching", "Forest Walks", "Conservation"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50 pt-20">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative py-20 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-yellow-600/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-green-500 to-yellow-500 rounded-full mb-6"
            >
              <Binoculars className="h-10 w-10 text-white" />
            </motion.div>
            
            <motion.h1 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6"
            >
              Wildlife Safaris
            </motion.h1>
            
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            >
              Embark on extraordinary wildlife adventures across Africa's most pristine wilderness areas. 
              Witness the Big Five, experience the Great Migration, and create unforgettable memories in nature's theater.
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
                icon: Binoculars,
                title: "Expert Rangers",
                description: "Professional wildlife guides with decades of experience tracking and spotting Africa's incredible animals."
              },
              {
                icon: Camera,
                title: "Photography Focus",
                description: "Specialized photography safaris with professional guidance to capture stunning wildlife images."
              },
              {
                icon: TreePine,
                title: "Conservation",
                description: "Support local conservation efforts while experiencing wildlife in their natural habitats."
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
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-yellow-500 rounded-full mb-4">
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Safari Tours</h2>
            <p className="text-xl text-gray-600">Discover Africa's incredible wildlife</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {safariTours.map((tour, index) => (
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
                        className="bg-gradient-to-r from-green-600 to-yellow-600 text-white px-6 py-2 rounded-lg hover:from-green-700 hover:to-yellow-700 transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl"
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

export default WildlifeSafaris;