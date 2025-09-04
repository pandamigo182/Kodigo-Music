import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-black py-4 px-6 sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-white flex items-center">
          <span className="text-green-500 mr-1">Kodigo</span> Music
        </Link>
        
        <div className="hidden md:flex space-x-6">
          <Link to="/" className="text-white hover:text-green-500 transition-colors">
            Inicio
          </Link>
          <Link to="/explore" className="text-white hover:text-green-500 transition-colors">
            Buscar
          </Link>
        </div>
        
        <div className="flex items-center space-x-4">
          <form className="relative hidden md:block">
            <input 
              type="text" 
              placeholder="Buscar artistas, canciones..."
              className="bg-gray-800 text-white px-4 py-2 rounded-full w-64 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button type="submit" className="absolute right-3 top-2.5">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </form>
          
          <button className="md:hidden text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;