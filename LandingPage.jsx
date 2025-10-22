import React, { useState } from "react";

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

function App() {
  const [search, setSearch] = useState("");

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

        {/* Search Bar */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow p-4 flex flex-col md:flex-row gap-3">
          <input
            type="text"
            placeholder="Search by city or locality"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none"
          />
          <select className="border border-gray-300 rounded-lg px-4 py-2">
            <option>Buy</option>
            <option>Rent</option>
          </select>
          <select className="border border-gray-300 rounded-lg px-4 py-2">
            <option>Apartment</option>
            <option>House</option>
            <option>Plot</option>
          </select>
          <select className="border border-gray-300 rounded-lg px-4 py-2">
            <option>Budget</option>
            <option>Below ₹50 Lakh</option>
            <option>₹50L - ₹1Cr</option>
            <option>Above ₹1Cr</option>
          </select>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
            Search
          </button>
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
          <p className="text-gray-600 mb-6">Share your details — we’ll call you in under 30 minutes.</p>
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
            <p>India’s trusted property discovery platform.</p>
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

export default App;
