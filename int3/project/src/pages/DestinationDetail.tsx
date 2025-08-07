import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Star, Clock, Users, MapPin, Calendar, Camera, Mountain, Utensils } from 'lucide-react';

const DestinationDetail = () => {
  const { id } = useParams();
  
  const destinations = {
    'santorini': {
      name: "Santorini, Greece",
      toursCount: "12 Tours Available",
      image: "https://images.pexels.com/photos/1010657/pexels-photo-1010657.jpeg?auto=compress&cs=tinysrgb&w=1200",
      gallery: [
        "https://images.pexels.com/photos/1285625/pexels-photo-1285625.jpeg?auto=compress&cs=tinysrgb&w=800",
        "https://images.pexels.com/photos/2901209/pexels-photo-2901209.jpeg?auto=compress&cs=tinysrgb&w=800",
        "https://images.pexels.com/photos/1010657/pexels-photo-1010657.jpeg?auto=compress&cs=tinysrgb&w=800"
      ],
      description: "Experience the magic of Santorini with its iconic blue-domed churches, stunning sunsets, and crystal-clear waters. This Greek island paradise offers a perfect blend of ancient history, volcanic landscapes, and Mediterranean charm.",
      highlights: [
        "Witness breathtaking sunsets from Oia village",
        "Explore ancient ruins of Akrotiri",
        "Wine tasting at volcanic vineyards",
        "Relax on unique black sand beaches"
      ],
      tours: [
        {
          id: 'santorini-sunset',
          title: "Santorini Sunset & Wine Tour",
          duration: "3 Days",
          price: "$899",
          rating: 4.9,
          reviews: 156,
          image: "https://images.pexels.com/photos/1010657/pexels-photo-1010657.jpeg?auto=compress&cs=tinysrgb&w=400"
        },
        {
          id: 'santorini-luxury',
          title: "Luxury Santorini Experience",
          duration: "5 Days",
          price: "$1,599",
          rating: 4.8,
          reviews: 89,
          image: "https://images.pexels.com/photos/2901209/pexels-photo-2901209.jpeg?auto=compress&cs=tinysrgb&w=400"
        }
      ]
    },
    'bali': {
      name: "Bali, Indonesia",
      toursCount: "18 Tours Available",
      image: "https://images.pexels.com/photos/2835436/pexels-photo-2835436.jpeg?auto=compress&cs=tinysrgb&w=1200",
      gallery: [
        "https://images.pexels.com/photos/2835436/pexels-photo-2835436.jpeg?auto=compress&cs=tinysrgb&w=800",
        "https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=800",
        "https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg?auto=compress&cs=tinysrgb&w=800"
      ],
      description: "Discover the Island of the Gods with its lush rice terraces, ancient temples, pristine beaches, and vibrant culture. Bali offers a perfect escape with spiritual experiences, adventure activities, and world-class hospitality.",
      highlights: [
        "Visit iconic Tegallalang Rice Terraces",
        "Explore ancient temples like Tanah Lot",
        "Relax on pristine beaches in Seminyak",
        "Experience traditional Balinese culture"
      ],
      tours: [
        {
          id: 'bali-cultural',
          title: "Bali Cultural Discovery",
          duration: "7 Days",
          price: "$1,299",
          rating: 4.9,
          reviews: 203,
          image: "https://images.pexels.com/photos/2835436/pexels-photo-2835436.jpeg?auto=compress&cs=tinysrgb&w=400"
        },
        {
          id: 'bali-adventure',
          title: "Bali Adventure & Wellness",
          duration: "10 Days",
          price: "$1,899",
          rating: 4.8,
          reviews: 127,
          image: "https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=400"
        }
      ]
    }
  };

  const destination = destinations[id as keyof typeof destinations];

  if (!destination) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Destination not found</h1>
          <Link to="/" className="text-blue-600 hover:text-blue-800">Return to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative h-96 overflow-hidden"
      >
        <img 
          src={destination.image} 
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
        <div className="absolute bottom-8 left-8 text-white">
          <Link to="/" className="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors">
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Destinations
          </Link>
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl font-bold mb-2"
          >
            {destination.name}
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-xl text-gray-200"
          >
            {destination.toursCount}
          </motion.p>
        </div>
      </motion.section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">About {destination.name}</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {destination.description}
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">Highlights</h3>
              <ul className="space-y-3 mb-8">
                {destination.highlights.map((highlight, index) => (
                  <motion.li 
                    key={index}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                    className="flex items-center text-gray-700"
                  >
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    {highlight}
                  </motion.li>
                ))}
              </ul>

              {/* Photo Gallery */}
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Photo Gallery</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
                {destination.gallery.map((image, index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                    whileHover={{ scale: 1.05 }}
                    className="overflow-hidden rounded-lg shadow-lg cursor-pointer"
                  >
                    <img 
                      src={image} 
                      alt={`${destination.name} ${index + 1}`}
                      className="w-full h-48 object-cover"
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="bg-gray-50 rounded-2xl p-6 sticky top-24"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Facts</h3>
              <div className="space-y-4 mb-8">
                <div className="flex items-center text-gray-700">
                  <MapPin className="h-5 w-5 text-blue-600 mr-3" />
                  <span>Multiple locations</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Calendar className="h-5 w-5 text-blue-600 mr-3" />
                  <span>Year-round destination</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Camera className="h-5 w-5 text-blue-600 mr-3" />
                  <span>Photography friendly</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Utensils className="h-5 w-5 text-blue-600 mr-3" />
                  <span>Local cuisine included</span>
                </div>
              </div>

              <div className="border-t pt-6">
                <h4 className="font-semibold text-gray-900 mb-4">Need Help Planning?</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Our travel experts are here to help you create the perfect itinerary.
                </p>
                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300">
                  Contact Expert
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Available Tours */}
        <motion.section
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Available Tours</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {destination.tours.map((tour, index) => (
              <motion.div
                key={tour.id}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1 + index * 0.2, duration: 0.6 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                <img 
                  src={tour.image} 
                  alt={tour.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600">{tour.rating} ({tour.reviews})</span>
                    </div>
                    <span className="text-2xl font-bold text-blue-600">{tour.price}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{tour.title}</h3>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{tour.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>Small Group</span>
                    </div>
                  </div>
                  
                  <Link
                    to={`/book/${tour.id}`}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <span>Book Now</span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default DestinationDetail;