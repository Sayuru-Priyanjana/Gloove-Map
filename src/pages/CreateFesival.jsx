// CreateFestival.jsx
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const API_URL = "http://localhost:3000/api/festivals";

export default function CreateFestival() {
  const [festivals, setFestivals] = useState([]);
  const [formData, setFormData] = useState({
    id: null,
    name: '',
    location: '',
    date: '',
    description: '',
    image: null,
  });

  const fetchFestivals = async () => {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error('Failed to fetch festivals');
      const data = await res.json();
      setFestivals(data);
    } catch (e) {
      console.error(e);
      alert('Failed to load festivals.');
    }
  };

  useEffect(() => { fetchFestivals(); }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData(prev => ({ ...prev, [name]: files ? files[0] : value }));
  };



  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const payload = {
      name: formData.name.trim(),
      location: formData.location.trim(),
      date: formData.date,
      description: formData.description?.trim() || "",
      imageLink: formData.imageLink?.trim() || "",
    };

    const url = formData.id ? `${API_URL}/${formData.id}` : API_URL;
    const method = formData.id ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.error || "Failed to save festival");
    }

    setFormData({ id: null, name: "", location: "", date: "", description: "", imageLink: "" });
    await fetchFestivals();
  } catch (err) {
    console.error(err);
    alert(err.message || "Error saving festival");
  }
};



  const handleDelete = async (id) => {
    if (!window.confirm("Delete this festival?")) return;
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete');
      await fetchFestivals();
    } catch (e) {
      console.error(e);
      alert('Error deleting festival');
    }
  };

  const toInputDate = (dStr) => {
    // If already yyyy-MM-dd, return as is.
    if (/^\d{4}-\d{2}-\d{2}$/.test(dStr)) return dStr;
    // Otherwise try to parse and convert
    const d = new Date(dStr);
    if (isNaN(d.getTime())) return '';
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const handleEdit = (festival) => {
    setFormData({
      id: festival._id,
      name: festival.name || '',
      location: festival.location || '',
      date: toInputDate(festival.date || ''),
      description: festival.description || '',
      image: null,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navbar />
      <main className="flex-grow container mx-auto px-6 py-10 flex flex-col lg:flex-row gap-10">
        {/* Left: Festivals List */}
        <div className="w-full lg:w-1/2 bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-3xl font-extrabold text-gray-800 mb-6">🎉 Festivals</h2>
          {festivals.length === 0 && (
            <p className="text-sm text-gray-500">No festivals yet. Create one on the right.</p>
          )}
          {festivals.map((f) => (
            <div
              key={f._id}
              className="border-b py-4 flex items-center justify-between hover:bg-gray-50 px-3 rounded-lg transition"
            >
              <div className="flex items-center gap-3">
                {f.image && (
                  <img
                    src={
                      f.image.startsWith('http')
                        ? f.image
                        : `http://localhost:3000${f.image}`
                    }
                    alt={f.name}
                    className="w-14 h-14 object-cover rounded-lg border"
                  />
                )}

                <div>
                  <h3 className="font-semibold text-lg text-gray-900">{f.name}</h3>
                  <p className="text-sm text-gray-500">
                    📅 {toInputDate(f.date)} | 📍 {f.location}
                  </p>
                 
                </div>
              </div>
              <div className="space-x-2">
                <button
                  onClick={() => handleEdit(f)}
                  className="px-3 py-1.5 bg-yellow-400 hover:bg-yellow-500 text-white text-sm font-medium rounded-lg shadow-sm transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(f._id)}
                  className="px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-lg shadow-sm transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Form */}
        <div className="w-full lg:w-1/2 bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-3xl font-extrabold text-gray-800 mb-6">
            {formData.id ? "✏️ Update Festival" : "➕ Create Festival"}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Festival Name"
              className="w-full border border-gray-300 px-4 py-2.5 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition"
              required
            />
            
            <input
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full border border-gray-300 px-4 py-2.5 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition"
              required
            />
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Location"
              className="w-full border border-gray-300 px-4 py-2.5 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition"
              required
            />
            
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Description"
              className="w-full border border-gray-300 px-4 py-2.5 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition min-h-[100px]"
            />
            
          <div className="space-y-4">
  

            {/* Image URL */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">Enter Image URL</label>
              <input
                type="text"
                name="imageLink"
                value={formData.imageLink || ''}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
                className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
              />
            </div>
          </div>


            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md transition"
            >
              {formData.id ? "Update Festival 🚀" : "Create Festival 🎨"}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}
