// components/sections/Hero.jsx
"use client";
import { useState } from 'react';
import Image from 'next/image';

export default function Hero() {
  const [formData, setFormData] = useState({
    pickUpDate: '',
    dropOffDate: '',
    selectedCar: '',
    location: '',
    selectedPlan: '',
    airportDelivery: false,
    airportDrop: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Booking request submitted! We will contact you soon.');
  };

  // Mock data
  const cars = [
    { id: '1', name: 'Maruti Swift' },
    { id: '2', name: 'Hyundai i20' },
    { id: '3', name: 'Honda City' },
    { id: '4', name: 'Toyota Innova' }
  ];

  const locations = [
    { id: '1', name: 'City Center' },
    { id: '2', name: 'Airport' },
    { id: '3', name: 'Railway Station' },
    { id: '4', name: 'Hotel Pickup' }
  ];

  const plans = [
    { id: '1', name: 'Daily Plan' },
    { id: '2', name: 'Weekly Plan' },
    { id: '3', name: 'Monthly Plan' },
    { id: '4', name: 'Hourly Plan' }
  ];

  return (
    <section className="relative min-h-screen flex items-center py-4 lg:py-8">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="relative h-full w-full">
          <Image
            src="/taxi.webp"
            alt="Car rental service"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-black opacity-50"></div>
        </div>
      </div>

      <div className="container mx-auto px-2 sm:px-4 z-10 w-full max-w-7xl">
        {/* Compact Header */}
        <div className="text-center mb-4 lg:mb-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2">
            RIZZ <span className="text-yellow-400">TOURS & TRAVELS</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white mb-3">
            <strong>Self Drive & Hire</strong>
          </p>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white">
            Experience freedom on the road with our self-drive car rentals. Choose from a wide range of vehicles to suit your journey.
          </p>
        </div>

        {/* Compact Form Container */}
        <div className="w-full max-w-full">
          <div className="bg-gray-100/80 backdrop-blur-lg border border-gray-200/50 rounded-xl shadow-xl p-4 sm:p-5 md:p-6">
            {/* Header Section */}
            <div className="text-center mb-4 sm:mb-5">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                Self-Drive
              </h2>
            </div>

            {/* Compact Booking Form */}
            <form onSubmit={handleSubmit}>
              {/* Form Grid - Optimized for space */}
              <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3 mb-4">
                {/* Pick Up Date */}
                <div className="min-w-0">
                  <label htmlFor="pickUpDate" className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1">
                    Pick Up Date
                  </label>
                  <input
                    type="date"
                    id="pickUpDate"
                    name="pickUpDate"
                    value={formData.pickUpDate}
                    onChange={handleChange}
                    className="w-full px-2 sm:px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white/95 text-gray-800 shadow-sm"
                    required
                  />
                </div>

                {/* Drop Off Date */}
                <div className="min-w-0">
                  <label htmlFor="dropOffDate" className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1">
                    Drop Off Date
                  </label>
                  <input
                    type="date"
                    id="dropOffDate"
                    name="dropOffDate"
                    value={formData.dropOffDate}
                    onChange={handleChange}
                    className="w-full px-2 sm:px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white/95 text-gray-800 shadow-sm"
                    required
                  />
                </div>

                {/* Select Car */}
                <div className="min-w-0">
                  <label htmlFor="selectedCar" className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1">
                    Select a car
                  </label>
                  <select
                    id="selectedCar"
                    name="selectedCar"
                    value={formData.selectedCar}
                    onChange={handleChange}
                    className="w-full px-2 sm:px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white/95 text-gray-800 shadow-sm"
                    required
                  >
                    <option value="" className="text-gray-500 text-xs sm:text-sm">Choose a car</option>
                    {cars.map(car => (
                      <option key={car.id} value={car.id} className="text-xs sm:text-sm">
                        {car.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Location */}
                <div className="min-w-0">
                  <label htmlFor="location" className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1">
                    Location
                  </label>
                  <select
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-2 sm:px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white/95 text-gray-800 shadow-sm"
                    required
                  >
                    <option value="" className="text-gray-500 text-xs sm:text-sm">Select location</option>
                    {locations.map(location => (
                      <option key={location.id} value={location.id} className="text-xs sm:text-sm">
                        {location.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Select Plan */}
                <div className="min-w-0">
                  <label htmlFor="selectedPlan" className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1">
                    Select Plan
                  </label>
                  <select
                    id="selectedPlan"
                    name="selectedPlan"
                    value={formData.selectedPlan}
                    onChange={handleChange}
                    className="w-full px-2 sm:px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white/95 text-gray-800 shadow-sm"
                    required
                  >
                    <option value="" className="text-gray-500 text-xs sm:text-sm">Choose plan</option>
                    {plans.map(plan => (
                      <option key={plan.id} value={plan.id} className="text-xs sm:text-sm">
                        {plan.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Submit Button */}
              <div className="text-center mb-2 sm:mb-3">
                <button
                  type="submit"
                  className="bg-blue-600 text-white py-2 sm:py-3 px-4 sm:px-6 rounded-lg text-sm sm:text-base font-bold hover:bg-blue-700 transition duration-300 shadow-md hover:shadow-lg w-full max-w-xs"
                >
                  Book Now
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}