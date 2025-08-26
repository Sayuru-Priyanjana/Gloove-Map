import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
const API_URL = "http://localhost:3000/api/festivals";

const ExplorerFestival = () => {
  const [festivals, setFestivals] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch festivals when component loads
  useEffect(() => {
    const fetchFestivals = async () => {
      try {
        const res = await axios.get(API_URL);
        setFestivals(res.data);
        
      } catch (err) {
        console.error("Error fetching festivals:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFestivals();
  }, []);

  if (loading) return <p>Loading festivals...</p>;

return (
  <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-purple-50">
    {/* Navbar */}
    <Navbar />

    {/* Main Content */}
    <main className="flex-grow container mx-auto px-6 py-12">
      <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-12">
        Explore Festivals 🎉
      </h2>

      {festivals.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">No festivals found.</p>
      ) : (
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
  {festivals.map((festival) => (
    <div
      key={festival._id}
      className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition transform hover:-translate-y-3 flex flex-col"
    >
      
      {festival.image && (
  <img
    src={
      festival.image.startsWith('http')
        ? festival.image      
        : `http://localhost:3000${festival.image}`
    }
    alt={festival.name}
    className="w-full h-48 object-cover rounded-t-3xl border-b border-gray-200"
  />
)}


      {/* Festival Details */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-extrabold text-gray-900 mb-3 hover:text-blue-600 transition">
          {festival.name}
        </h3>

        <p className="text-gray-600 text-sm flex items-center gap-2 mb-2">
          📍 <span className="font-medium">{festival.location}</span>
        </p>

        <p className="text-gray-600 text-sm flex items-center gap-2 mb-4">
          📅 <span className="font-medium">{new Date(festival.date).toDateString()}</span>
        </p>

        <p className="text-gray-700 text-sm flex-grow">{festival.description}</p>

        <button className="mt-5 w-full py-3 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white rounded-2xl font-semibold shadow-lg transition transform hover:-translate-y-1">
          View Details
        </button>
      </div>
    </div>
  ))}
</div>

      )}
    </main>

    {/* Footer */}
    <Footer />
  </div>
);
}


export default ExplorerFestival;
