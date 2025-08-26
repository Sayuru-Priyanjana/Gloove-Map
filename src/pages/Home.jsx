
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';


const featuredFestivals = [
  {
    id: 1,
    name: "Ultra Music Festival",
    date: "August 28-30, 2025",
    location: "Miami, FL",
    image: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Coachella",
    date: "April 11-20, 2025",
    location: "Indio, CA",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Glastonbury",
    date: "June 25-29, 2025",
    location: "Pilton, UK",
    image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80"
  }
];
export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-indigo-50">
      <Navbar />
      
      
      {/* Hero Section */}
      <section className="relative py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold text-purple-900 mb-6 leading-tight">
            Craft Your <span className="text-indigo-600">Perfect</span> Festival Experience
          </h1>
          <p className="text-xl text-purple-800 mb-10 max-w-2xl mx-auto">
            Build, customize and share your dream lineup with our interactive tools
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="/explorerfestival" 
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105"
            >
              Explore Festivals →
            </a>
            <a 
              href="/signup" 
              className="px-8 py-4 bg-white text-purple-700 font-bold rounded-full shadow-md hover:shadow-lg transition-all border-2 border-purple-200 hover:border-purple-300"
            >
              Create Account
            </a>
          </div>
        </div>


        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {['EDM', 'Rock', 'Jazz', 'Hip-Hop'].map(genre => (
            <div 
              key={genre} 
              className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-sm transition-shadow border border-white hover:bg-indigo-50 hover:shadow-lg hover:scale-105 duration-300"
            >
              <div className="text-4xl mb-3">🎵</div>
              <h3 className="font-bold text-purple-900">{genre}</h3>
            </div>
          ))}
        </div>
      </section>


      {/* Featured Festivals */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-purple-900">Featured Festivals</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredFestivals.map(festival => (
              <div key={festival.id} className="group relative overflow-hidden rounded-2xl shadow-lg h-80">
                <img 
                  src={festival.image} 
                  alt={festival.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                  <div>
                    <h3 className="text-white text-2xl font-bold">{festival.name}</h3>
                    <p className="text-purple-200">{festival.date} • {festival.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}