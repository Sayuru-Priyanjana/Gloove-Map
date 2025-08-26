import { useState, useEffect } from "react";

export default function Navbar() {
  const [user, setUser] = useState(null);


  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('usergloove'));
    setUser(storedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('usergloove'); 
    setUser(null); 
    window.location.href = '/login'; 
  };

  return (
    <header className="bg-gradient-to-r from-purple-800 to-indigo-900 shadow-lg">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <img src="logo.png" alt="logo" />
            </div>
            <span className="text-white text-2xl font-bold">Gloove Map</span>
          </a>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="/" className="text-white hover:text-purple-300 transition-colors">
              Home
            </a>

            <a href="/explorerfestival" className="text-white hover:text-purple-300 transition-colors">
              Explore Festivals
            </a>
            <a href="/createfestival" className="text-white hover:text-purple-300 transition-colors">
              Create Festival
            </a>

            {user ? (
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg bg-white text-purple-800 font-medium hover:bg-purple-100 transition-colors"
              >
                Logout
              </button>
            ) : (
              <a
                href="/login"
                className="px-4 py-2 rounded-lg bg-white text-purple-800 font-medium hover:bg-purple-100 transition-colors"
              >
                Login
              </a>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
