import React, { useState, useEffect } from "react";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";

// Mock data for Indian localities
const indianLocalities = [
  "Andheri, Mumbai", "Bandra, Mumbai", "Colaba, Mumbai", "Dadar, Mumbai",
  "Koramangala, Bangalore", "Indiranagar, Bangalore", "HSR Layout, Bangalore",
  "Aundh, Pune", "Koregaon Park, Pune", "Viman Nagar, Pune",
  "Connaught Place, Delhi", "Hauz Khas, Delhi", "Dwarka, Delhi",
  "Jubilee Hills, Hyderabad", "Banjara Hills, Hyderabad", "Gachibowli, Hyderabad",
  "Salt Lake, Kolkata", "Park Street, Kolkata", "New Town, Kolkata"
];

const propertyTypes = [
  { id: "apartment", label: "Apartment" },
  { id: "villa", label: "Villa" },
  { id: "plot", label: "Plot" },
  { id: "house", label: "House" },
  { id: "penthouse", label: "Penthouse" }
];

const properties = [
  {
    id: 1,
    image: "https://via.placeholder.com/400x250",
    title: "2 BHK Apartment in Pune",
    price: "₹ 55 Lakh",
    details: "950 sqft · 2 Baths · Parking",
  },
  {
    id: 2,
    image: "https://via.placeholder.com/400x250",
    title: "3 BHK Villa in Bangalore",
    price: "₹ 1.2 Crore",
    details: "1800 sqft · 3 Baths · Garden",
  },
  {
    id: 3,
    image: "https://via.placeholder.com/400x250",
    title: "1 BHK Flat in Mumbai",
    price: "₹ 35 Lakh",
    details: "600 sqft · 1 Bath · Balcony",
  },
  {
    id: 4,
    image: "https://via.placeholder.com/400x250",
    title: "Plot for Sale in Hyderabad",
    price: "₹ 45 Lakh",
    details: "2000 sqft · North Facing",
  },
];

function LandingPage() {
  const [search, setSearch] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [priceRange, setPriceRange] = useState([20, 100]); // in lakhs
  const [selectedPropertyTypes, setSelectedPropertyTypes] = useState([]);
  const [locality, setLocality] = useState("");
  const [filteredLocalities, setFilteredLocalities] = useState([]);
  const [propertyType, setPropertyType] = useState("Buy");
  const [activeFilters, setActiveFilters] = useState([]);

  // Handle locality search and autocomplete
  useEffect(() => {
    if (locality.length > 1) {
      const filtered = indianLocalities.filter(loc => 
        loc.toLowerCase().includes(locality.toLowerCase())
      );
      setFilteredLocalities(filtered);
    } else {
      setFilteredLocalities([]);
    }
  }, [locality]);

  // Update active filters
  useEffect(() => {
    const filters = [];
    
    if (propertyType) {
      filters.push(propertyType);
    }
    
    if (selectedPropertyTypes.length > 0) {
      filters.push(selectedPropertyTypes.length === 1 
        ? selectedPropertyTypes[0] 
        : `${selectedPropertyTypes.length} Property Types`);
    }
    
    if (priceRange[0] !== 20 || priceRange[1] !== 100) {
      filters.push(`₹${priceRange[0]}L - ₹${priceRange[1]}L`);
    }
    
    if (locality) {
      filters.push(locality);
    }
    
    setActiveFilters(filters);
  }, [propertyType, selectedPropertyTypes, priceRange, locality]);

  const handlePropertyTypeChange = (type) => {
    if (selectedPropertyTypes.includes(type)) {
      setSelectedPropertyTypes(selectedPropertyTypes.filter(t => t !== type));
    } else {
      setSelectedPropertyTypes([...selectedPropertyTypes, type]);
    }
  };

  const handleResetFilters = () => {
    setPriceRange([20, 100]);
    setSelectedPropertyTypes([]);
    setLocality("");
    setPropertyType("Buy");
  };

  return (
    <div className="font-sans bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-white shadow sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">RealEstate.in</h1>
          <nav className="hidden md:flex gap-6 text-gray-700">
            <a href="#" className="hover:text-blue-600">Buy</a>
            <a href="#" className="hover:text-blue-600">Rent</a>
            <a href="#" className="hover:text-blue-600">Sell</a>
            <a href="#" className="hover:text-blue-600">About</a>
            <a href="#" className="hover:text-blue-600">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-blue-50 py-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Find your dream home in India — fast and verified.
        </h2>
        <p className="text-gray-600 mb-8">
          Browse verified properties across top Indian cities.
        </p>

        {/* Search Bar and Filter Panel */}
        <div className="max-w-4xl mx-auto">
          {/* Main Search Bar */}
          <div className="bg-white rounded-t-2xl shadow p-4 flex flex-col md:flex-row gap-3">
            <input
              type="text"
              placeholder="Search by city or locality"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none"
            />
            <select 
              className="border border-gray-300 rounded-lg px-4 py-2"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
            >
              <option>Buy</option>
              <option>Rent</option>
            </select>
            <button 
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
            >
              {isFilterOpen ? "Hide Filters" : "More Filters"}
            </button>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
              Search
            </button>
          </div>
          
          {/* Filter Summary Chips */}
          {activeFilters.length > 0 && (
            <div className="bg-white px-4 py-2 flex flex-wrap gap-2">
              {activeFilters.map((filter, index) => (
                <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                  {filter}
                </span>
              ))}
              {activeFilters.length > 0 && (
                <button 
                  onClick={handleResetFilters}
                  className="text-red-600 text-sm hover:underline"
                >
                  Reset All
                </button>
              )}
            </div>
          )}

          {/* Collapsible Filter Panel */}
          {isFilterOpen && (
            <div className="bg-white rounded-b-2xl shadow p-4 border-t border-gray-200 transition-all duration-300 ease-in-out">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Price Range Slider */}
                <div>
                  <h3 className="font-semibold mb-3">Price Range (in Lakhs)</h3>
                  <div className="px-2">
                    <Slider
                      range
                      min={1}
                      max={200}
                      value={priceRange}
                      onChange={setPriceRange}
                      trackStyle={[{ backgroundColor: '#2563EB' }]}
                      handleStyle={[
                        { backgroundColor: 'white', borderColor: '#2563EB' },
                        { backgroundColor: 'white', borderColor: '#2563EB' }
                      ]}
                      railStyle={{ backgroundColor: '#E5E7EB' }}
                    />
                    <div className="flex justify-between mt-2 text-sm text-gray-600">
                      <span>₹{priceRange[0]} Lakh</span>
                      <span>₹{priceRange[1]} Lakh</span>
                    </div>
                  </div>
                </div>

                {/* Property Type Checkboxes */}
                <div>
                  <h3 className="font-semibold mb-3">Property Type</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {propertyTypes.map(type => (
                      <label key={type.id} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={selectedPropertyTypes.includes(type.label)}
                          onChange={() => handlePropertyTypeChange(type.label)}
                          className="rounded text-blue-600 focus:ring-blue-500"
                        />
                        <span>{type.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Locality Autocomplete */}
                <div className="md:col-span-2">
                  <h3 className="font-semibold mb-3">Locality</h3>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Type to search localities"
                      value={locality}
                      onChange={(e) => setLocality(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none"
                    />
                    {filteredLocalities.length > 0 && (
                      <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                        {filteredLocalities.map((loc, index) => (
                          <div
                            key={index}
                            className="px-4 py-2 hover:bg-blue-50 cursor-pointer"
                            onClick={() => {
                              setLocality(loc);
                              setFilteredLocalities([]);
                            }}
                          >
                            {loc}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Reset Button */}
              <div className="mt-6 flex justify-end">
                <button
                  onClick={handleResetFilters}
                  className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300"
                >
                  Reset Filters
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-white py-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 text-center gap-4">
          <div>
            <h3 className="text-xl font-bold text-blue-600">2500+</h3>
            <p>Properties Listed</p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-blue-600">1200+</h3>
            <p>Happy Customers</p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-blue-600">Trusted</h3>
            <p>Local Agents</p>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6 text-center">Featured Properties</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((p) => (
              <div key={p.id} className="bg-white rounded-2xl shadow hover:shadow-lg transition">
                <img src={p.image} alt={p.title} className="rounded-t-2xl w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="text-blue-600 font-bold mt-1">{p.price}</p>
                  <p className="text-gray-600 text-sm mt-1">{p.details}</p>
                  <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Capture */}
      <section className="py-12 bg-blue-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">Looking for something specific?</h2>
          <p className="text-gray-600 mb-6">Share your details — we'll call you in under 30 minutes.</p>
          <form className="bg-white rounded-2xl shadow-md p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <input type="text" placeholder="Name" className="border border-gray-300 rounded-lg px-4 py-2" />
            <input type="email" placeholder="Email" className="border border-gray-300 rounded-lg px-4 py-2" />
            <input type="tel" placeholder="Phone" className="border border-gray-300 rounded-lg px-4 py-2" />
            <div className="md:col-span-3 flex justify-center gap-3 mt-2">
              <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                Get a Callback
              </button>
              <a
                href="https://wa.me/911234567890"
                className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 flex items-center gap-2"
              >
                <span>💬</span> WhatsApp
              </a>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-200 py-8 mt-12">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-xl font-bold text-white mb-2">RealEstate.in</h3>
            <p>India's trusted property discovery platform.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Quick Links</h4>
            <ul className="space-y-1">
              <li><a href="#" className="hover:text-white">Buy</a></li>
              <li><a href="#" className="hover:text-white">Rent</a></li>
              <li><a href="#" className="hover:text-white">About</a></li>
              <li><a href="#" className="hover:text-white">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Contact</h4>
            <p>123 MG Road, Bengaluru</p>
            <p>📞 +91 98765 43210</p>
            <p>✉️ info@realestate.in</p>
          </div>
        </div>
        <div className="text-center text-gray-400 mt-6 text-sm">
          © {new Date().getFullYear()} RealEstate.in — All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;