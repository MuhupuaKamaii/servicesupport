import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Users, CreditCard, Shield, CheckCircle, Star, Clock, MapPin } from 'lucide-react';

const TourBooking = () => {
  const { tourId } = useParams();
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    guests: 2,
    date: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    specialRequests: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: ''
  });

  const tours = {
    'swiss-alps': {
      title: "Swiss Alps Adventure",
      location: "Switzerland",
      duration: "7 Days",
      price: 2499,
      rating: 4.9,
      reviews: 127,
      image: "https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg?auto=compress&cs=tinysrgb&w=800",
      includes: [
        "7 nights luxury accommodation",
        "Daily breakfast",
        "Mountain hiking tours",
        "Cable car rides",
        "Professional guide",
        "Transportation"
      ]
    },
    'maldives-paradise': {
      title: "Tropical Paradise Escape",
      location: "Maldives",
      duration: "5 Days",
      price: 3299,
      rating: 4.8,
      reviews: 89,
      image: "https://images.pexels.com/photos/1287460/pexels-photo-1287460.jpeg?auto=compress&cs=tinysrgb&w=800",
      includes: [
        "5 nights overwater villa",
        "All meals included",
        "Snorkeling equipment",
        "Spa treatments",
        "Seaplane transfers",
        "Private beach access"
      ]
    },
    'rome-discovery': {
      title: "Ancient Rome Discovery",
      location: "Italy",
      duration: "6 Days",
      price: 1899,
      rating: 4.7,
      reviews: 203,
      image: "https://images.pexels.com/photos/532263/pexels-photo-532263.jpeg?auto=compress&cs=tinysrgb&w=800",
      includes: [
        "6 nights central accommodation",
        "Daily breakfast",
        "Colosseum skip-the-line tickets",
        "Vatican Museums tour",
        "Local food tours",
        "Professional guide"
      ]
    },
    'northern-lights': {
      title: "Northern Lights Quest",
      location: "Iceland",
      duration: "8 Days",
      price: 2799,
      rating: 4.9,
      reviews: 156,
      image: "https://images.pexels.com/photos/1933316/pexels-photo-1933316.jpeg?auto=compress&cs=tinysrgb&w=800",
      includes: [
        "8 nights accommodation",
        "Daily breakfast",
        "Northern lights tours",
        "Glacier hiking",
        "Blue Lagoon entry",
        "4WD vehicle rental"
      ]
    },
    'kenya-safari': {
      title: "Safari Adventure",
      location: "Kenya",
      duration: "10 Days",
      price: 4199,
      rating: 4.8,
      reviews: 92,
      image: "https://images.pexels.com/photos/631292/pexels-photo-631292.jpeg?auto=compress&cs=tinysrgb&w=800",
      includes: [
        "10 nights safari lodges",
        "All meals included",
        "Game drives",
        "Professional safari guide",
        "Park entrance fees",
        "Airport transfers"
      ]
    },
    'japan-cherry-blossom': {
      title: "Cherry Blossom Journey",
      location: "Japan",
      duration: "9 Days",
      price: 3599,
      rating: 4.9,
      reviews: 178,
      image: "https://images.pexels.com/photos/2070033/pexels-photo-2070033.jpeg?auto=compress&cs=tinysrgb&w=800",
      includes: [
        "9 nights accommodation",
        "Daily breakfast",
        "Temple visits",
        "Tea ceremony experience",
        "Bullet train passes",
        "Cultural guide"
      ]
    },
    'santorini-sunset': {
      title: "Santorini Sunset & Wine Tour",
      location: "Santorini, Greece",
      duration: "3 Days",
      price: 899,
      rating: 4.9,
      reviews: 156,
      image: "https://images.pexels.com/photos/1010657/pexels-photo-1010657.jpeg?auto=compress&cs=tinysrgb&w=800",
      includes: [
        "3 nights luxury accommodation",
        "Daily breakfast",
        "Wine tasting tour",
        "Sunset viewing at Oia",
        "Professional guide",
        "Transportation"
      ]
    },
    'santorini-luxury': {
      title: "Luxury Santorini Experience",
      location: "Santorini, Greece",
      duration: "5 Days",
      price: 1599,
      rating: 4.8,
      reviews: 89,
      image: "https://images.pexels.com/photos/2901209/pexels-photo-2901209.jpeg?auto=compress&cs=tinysrgb&w=800",
      includes: [
        "5 nights luxury resort",
        "All meals included",
        "Private yacht tour",
        "Spa treatments",
        "Wine cellar visits",
        "Personal concierge"
      ]
    },
    'bali-cultural': {
      title: "Bali Cultural Discovery",
      location: "Bali, Indonesia",
      duration: "7 Days",
      price: 1299,
      rating: 4.9,
      reviews: 203,
      image: "https://images.pexels.com/photos/2835436/pexels-photo-2835436.jpeg?auto=compress&cs=tinysrgb&w=800",
      includes: [
        "7 nights accommodation",
        "All meals included",
        "Temple visits",
        "Rice terrace tour",
        "Cultural performances",
        "Airport transfers"
      ]
    },
    'bali-adventure': {
      title: "Bali Adventure & Wellness",
      location: "Bali, Indonesia",
      duration: "10 Days",
      price: 1899,
      rating: 4.8,
      reviews: 127,
      image: "https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=800",
      includes: [
        "10 nights accommodation",
        "Daily breakfast",
        "Adventure activities",
        "Spa treatments",
        "Yoga classes",
        "Cultural tours"
      ]
    },
    'patagonia-trek': {
      title: "Patagonia Wilderness Trek",
      location: "Chile & Argentina",
      duration: "12 Days",
      price: 3899,
      rating: 4.8,
      reviews: 89,
      image: "https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=800",
      includes: [
        "12 days camping & lodges",
        "All meals included",
        "Trekking equipment",
        "Professional guides",
        "Park permits",
        "Transportation"
      ]
    },
    'nepal-everest': {
      title: "Everest Base Camp Trek",
      location: "Nepal",
      duration: "14 Days",
      price: 2299,
      rating: 4.7,
      reviews: 203,
      image: "https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg?auto=compress&cs=tinysrgb&w=800",
      includes: [
        "14 days tea house stays",
        "All meals included",
        "Trekking permits",
        "Sherpa guide",
        "Porter service",
        "Kathmandu accommodation"
      ]
    },
    'new-zealand-adventure': {
      title: "New Zealand Extreme Adventure",
      location: "New Zealand",
      duration: "10 Days",
      price: 3299,
      rating: 4.8,
      reviews: 167,
      image: "https://images.pexels.com/photos/1006293/pexels-photo-1006293.jpeg?auto=compress&cs=tinysrgb&w=800",
      includes: [
        "10 nights accommodation",
        "Daily breakfast",
        "Adventure activities",
        "Equipment rental",
        "Professional guides",
        "Transportation"
      ]
    },
    'costa-rica-adventure': {
      title: "Costa Rica Adventure",
      location: "Costa Rica",
      duration: "9 Days",
      price: 1899,
      rating: 4.6,
      reviews: 134,
      image: "https://images.pexels.com/photos/1903702/pexels-photo-1903702.jpeg?auto=compress&cs=tinysrgb&w=800",
      includes: [
        "9 nights eco-lodges",
        "All meals included",
        "Adventure activities",
        "Wildlife tours",
        "National park fees",
        "Transportation"
      ]
    },
    'egypt-pharaohs': {
      title: "Land of the Pharaohs",
      location: "Egypt",
      duration: "8 Days",
      price: 2299,
      rating: 4.6,
      reviews: 156,
      image: "https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg?auto=compress&cs=tinysrgb&w=800",
      includes: [
        "8 nights accommodation",
        "All meals included",
        "Pyramid tours",
        "Nile cruise",
        "Museum entries",
        "Egyptologist guide"
      ]
    },
    'india-golden-triangle': {
      title: "India Golden Triangle",
      location: "India",
      duration: "10 Days",
      price: 1799,
      rating: 4.5,
      reviews: 234,
      image: "https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg?auto=compress&cs=tinysrgb&w=800",
      includes: [
        "10 nights accommodation",
        "Daily breakfast",
        "Monument entries",
        "Cultural guide",
        "Transportation",
        "Airport transfers"
      ]
    },
    'peru-inca-trail': {
      title: "Inca Trail & Machu Picchu",
      location: "Peru",
      duration: "7 Days",
      price: 2199,
      rating: 4.8,
      reviews: 189,
      image: "https://images.pexels.com/photos/2356045/pexels-photo-2356045.jpeg?auto=compress&cs=tinysrgb&w=800",
      includes: [
        "7 days camping & hotels",
        "All meals included",
        "Trekking permits",
        "Professional guide",
        "Porter service",
        "Machu Picchu entry"
      ]
    },
    'morocco-imperial-cities': {
      title: "Morocco Imperial Cities",
      location: "Morocco",
      duration: "8 Days",
      price: 1699,
      rating: 4.4,
      reviews: 167,
      image: "https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg?auto=compress&cs=tinysrgb&w=800",
      includes: [
        "8 nights accommodation",
        "Daily breakfast",
        "City tours",
        "Desert excursion",
        "Cultural guide",
        "Transportation"
      ]
    },
    'family-disney': {
      title: "Disney World Family Magic",
      location: "Florida, USA",
      duration: "5 Days",
      price: 1599,
      rating: 4.6,
      reviews: 245,
      image: "https://images.pexels.com/photos/1796730/pexels-photo-1796730.jpeg?auto=compress&cs=tinysrgb&w=800",
      includes: [
        "5 nights family resort",
        "Daily breakfast",
        "Park tickets",
        "Fast pass access",
        "Character dining",
        "Transportation"
      ]
    },
    'luxury-yacht': {
      title: "Mediterranean Yacht Charter",
      location: "Mediterranean",
      duration: "12 Days",
      price: 8999,
      rating: 4.9,
      reviews: 67,
      image: "https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=800",
      includes: [
        "12 days private yacht",
        "All meals included",
        "Professional crew",
        "Water sports equipment",
        "Exclusive ports",
        "Concierge service"
      ]
    }
  };

  const tour = tours[tourId as keyof typeof tours];

  if (!tour) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Tour not found</h1>
          <Link to="/" className="text-blue-600 hover:text-blue-800">Return to Home</Link>
        </div>
      </div>
    );
  }

  const totalPrice = tour.price * bookingData.guests;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value
    });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 4) {
      nextStep();
    } else {
      // Process booking
      console.log('Booking submitted:', bookingData);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8 transition-colors">
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Tours
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  {[1, 2, 3, 4].map((stepNumber) => (
                    <div key={stepNumber} className="flex items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                        step >= stepNumber ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                      }`}>
                        {step > stepNumber ? <CheckCircle className="h-5 w-5" /> : stepNumber}
                      </div>
                      {stepNumber < 4 && (
                        <div className={`w-16 h-1 mx-2 ${
                          step > stepNumber ? 'bg-blue-600' : 'bg-gray-200'
                        }`}></div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Details</span>
                  <span>Personal Info</span>
                  <span>Payment</span>
                  <span>Confirmation</span>
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                {/* Step 1: Tour Details */}
                {step === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Tour Details</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Number of Guests
                        </label>
                        <select
                          name="guests"
                          value={bookingData.guests}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          {[1, 2, 3, 4, 5, 6].map(num => (
                            <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
                          ))}
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Departure Date
                        </label>
                        <input
                          type="date"
                          name="date"
                          value={bookingData.date}
                          onChange={handleInputChange}
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>
                    </div>

                    <div className="mt-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Special Requests (Optional)
                      </label>
                      <textarea
                        name="specialRequests"
                        value={bookingData.specialRequests}
                        onChange={handleInputChange}
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Any dietary restrictions, accessibility needs, or special occasions..."
                      />
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Personal Information */}
                {step === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Personal Information</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          First Name
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={bookingData.firstName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Last Name
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={bookingData.lastName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={bookingData.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={bookingData.phone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Payment */}
                {step === 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment Information</h2>
                    
                    <div className="bg-blue-50 p-4 rounded-lg mb-6 flex items-center">
                      <Shield className="h-5 w-5 text-blue-600 mr-2" />
                      <span className="text-sm text-blue-800">Your payment information is secure and encrypted</span>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Card Number
                        </label>
                        <input
                          type="text"
                          name="cardNumber"
                          value={bookingData.cardNumber}
                          onChange={handleInputChange}
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Expiry Date
                          </label>
                          <input
                            type="text"
                            name="expiryDate"
                            value={bookingData.expiryDate}
                            onChange={handleInputChange}
                            placeholder="MM/YY"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            CVV
                          </label>
                          <input
                            type="text"
                            name="cvv"
                            value={bookingData.cvv}
                            onChange={handleInputChange}
                            placeholder="123"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Cardholder Name
                        </label>
                        <input
                          type="text"
                          name="cardName"
                          value={bookingData.cardName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Confirmation */}
                {step === 4 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center"
                  >
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="h-10 w-10 text-green-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Booking Confirmed!</h2>
                    <p className="text-lg text-gray-600 mb-8">
                      Thank you for booking with WanderLux Tours. Your adventure awaits!
                    </p>
                    <div className="bg-gray-50 rounded-lg p-6 text-left">
                      <h3 className="font-semibold text-gray-900 mb-4">Booking Details:</h3>
                      <div className="space-y-2 text-sm text-gray-600">
                        <p><strong>Tour:</strong> {tour.title}</p>
                        <p><strong>Date:</strong> {bookingData.date}</p>
                        <p><strong>Guests:</strong> {bookingData.guests}</p>
                        <p><strong>Total:</strong> ${totalPrice.toLocaleString()}</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8">
                  {step > 1 && step < 4 && (
                    <button
                      type="button"
                      onClick={prevStep}
                      className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Previous
                    </button>
                  )}
                  
                  {step < 4 ? (
                    <button
                      type="submit"
                      className="ml-auto px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
                    >
                      {step === 3 ? 'Complete Booking' : 'Continue'}
                    </button>
                  ) : (
                    <Link
                      to="/"
                      className="ml-auto px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
                    >
                      Return Home
                    </Link>
                  )}
                </div>
              </form>
            </motion.div>
          </div>

          {/* Tour Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="bg-white rounded-2xl shadow-lg p-6 sticky top-8"
            >
              <img 
                src={tour.image} 
                alt={tour.title}
                className="w-full h-48 object-cover rounded-lg mb-6"
              />
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">{tour.title}</h3>
              
              <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                <div className="flex items-center space-x-1">
                  <MapPin className="h-4 w-4" />
                  <span>{tour.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{tour.duration}</span>
                </div>
              </div>

              <div className="flex items-center space-x-1 mb-6">
                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                <span className="text-sm text-gray-600">{tour.rating} ({tour.reviews} reviews)</span>
              </div>

              <div className="border-t pt-4 mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">What's Included:</h4>
                <ul className="space-y-2">
                  {tour.includes.map((item, index) => (
                    <li key={index} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">Price per person:</span>
                  <span className="font-semibold">${tour.price.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">Guests:</span>
                  <span className="font-semibold">{bookingData.guests}</span>
                </div>
                <div className="flex justify-between items-center text-lg font-bold text-gray-900 pt-2 border-t">
                  <span>Total:</span>
                  <span>${totalPrice.toLocaleString()}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourBooking;