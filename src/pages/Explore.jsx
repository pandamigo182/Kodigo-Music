import { useState } from 'react';

const Explore = () => {
  // Form state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('artist');
  const [error, setError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Generos
  const rockGenres = [
    { id: 1, name: 'Rock Clasico', description: 'Lo mejor del Rock de los 1960s-1980s', image: 'https://i1.sndcdn.com/artworks-WkvVzezAB49FhTBi-mETICg-t500x500.jpg' },
    { id: 2, name: 'Hard Rock', description: 'Lo mejor del Hard Rock', image: 'https://static.qobuz.com/images/covers/ia/z8/ab6wlte7gz8ia_600.jpg' },
    { id: 3, name: 'Heavy Metal', description: 'Lo mejor del Heavy Metal', image: 'https://pm1.aminoapps.com/6475/7b57bc33e86444a0a1caa71c67dde77afe12b60d_hq.jpg' },
    { id: 4, name: 'Rock Progresivo', description: 'Lo mejor del Rock Progresivo', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTv7s6DeMUOZCPIokgzPbRi83E1WRq__y1Nhv3IKPft6qoFV7PLfsJWZIWtuxH4OutSsjI' },
    { id: 5, name: 'Punk Rock', description: 'Lo mejor del Punk Rock', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRR9K3Rx-ufXUCNwKpzkkXNHyX7X9OhyRP2w&s' },
    { id: 6, name: 'Rock Alternativo', description: 'Lo mejor del Rock Alternativo', image: 'https://i.scdn.co/image/ab67616d0000b273d7180f6230192c9210b9129e' },
  ];
  
  // Bandas de Rock por decadas
  const rockByDecade = [
    { 
      decade: '1960s', 
      bands: ['The Beatles', 'The Rolling Stones', 'The Who', 'The Doors', 'Led Zeppelin']
    },
    { 
      decade: '1970s', 
      bands: ['Pink Floyd', 'Black Sabbath', 'Queen', 'AC/DC', 'Aerosmith']
    },
    { 
      decade: '1980s', 
      bands: ['Guns N\'Roses', 'Metallica', 'U2', 'Bon Jovi', 'Def Leppard']
    },
    { 
      decade: '1990s', 
      bands: ['Nirvana', 'Pearl Jam', 'Radiohead', 'Red Hot Chili Peppers', 'Foo Fighters']
    },
    { 
      decade: '2000s', 
      bands: ['Linkin Park', 'Muse', 'The Strokes', 'Arctic Monkeys', 'The Killers']
    },
  ];

  
  const handleSubmit = (e) => {
    e.preventDefault();
        
    if (searchQuery.trim().length < 2) {
      setError('Ingresa al menos 2 caracteres');
      return;
    }
    
    setError('');
    setIsSubmitted(true);
    
    
    console.log('Searching for:', searchQuery, 'Type:', searchType);
  };

  return (
    <div className="pb-24"> {/* Extra padding at bottom for music player */}
      {/* Search Section */}
      <section className="mb-12">
        <h1 className="text-3xl font-bold text-white mb-6">Explora</h1>
        
        <div className="bg-gray-800 rounded-lg p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="searchType" className="block text-gray-300 mb-2">Buscar por...</label>
              <select
                id="searchType"
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
                className="w-full bg-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="artista">Artista</option>
                <option value="album">Album</option>
                <option value="cancion">Canción</option>
              </select>
            </div>
            
            <div>
              <label htmlFor="searchQuery" className="block text-gray-300 mb-2">Nombre</label>
              <input
                type="text"
                id="searchQuery"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Ingresa el nombre del ${searchType} que deseas buscar...`}
                className="w-full bg-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              {error && <p className="text-red-500 mt-2">{error}</p>}
            </div>
            
            <button 
              type="submit" 
              className="bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-6 rounded-lg transition-colors w-full md:w-auto"
            >
              Buscar 🔎
            </button>
          </form>
          
          {isSubmitted && (
            <div className="mt-6 p-4 bg-gray-700 rounded-lg">
              <p className="text-white">Showing results for "{searchQuery}" in {searchType}s</p>
              <p className="text-gray-400 mt-2">Lo siento 😣, no se encontraron resultados. Intenta con otro nombre.</p>
            </div>
          )}
        </div>
      </section>

      {/* Rock Genres */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">Generos</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rockGenres.map(genre => (
            <div key={genre.id} className="bg-gray-800 rounded-lg overflow-hidden flex hover:bg-gray-700 transition-colors">
              <img 
                src={genre.image} 
                alt={genre.name} 
                className="w-24 h-24 object-cover"
              />
              <div className="p-4">
                <h3 className="text-white font-medium">{genre.name}</h3>
                <p className="text-gray-400 text-sm">{genre.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Rock by Decade */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-6">Explora por década</h2>
        
        <div className="space-y-6">
          {rockByDecade.map((item, index) => (
            <div key={index} className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-white mb-4">{item.decade}</h3>
              <div className="flex flex-wrap gap-2">
                {item.bands.map((band, bandIndex) => (
                  <span 
                    key={bandIndex} 
                    className="bg-gray-700 text-white px-3 py-1 rounded-full text-sm hover:bg-green-500 transition-colors cursor-pointer"
                  >
                    {band}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Explore;