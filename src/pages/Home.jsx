import { useState } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  
  const featuredArtists = [
    { id: 1, name: 'AC/DC', image: 'https://tse3.mm.bing.net/th/id/OIP.wNSQlmHitImcgLm4_uxOewHaEs?r=0&cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3', genre: 'Hard Rock' },
    { id: 2, name: 'Metallica', image: 'https://th.bing.com/th/id/R.8ed9f813d4828769e5a263d45767a258?rik=s0%2fwonDu%2fEOV6g&riu=http%3a%2f%2fwww.peoples.ru%2fart%2fmusic%2frock%2fmetallica%2fmetallica_2.jpg&ehk=48Q%2fiJ2tE1VsmMCPV0kNxKRG%2buD5nqUQ6fEJJxl9Zng%3d&risl=1&pid=ImgRaw&r=0', genre: 'Heavy Metal' },
    { id: 3, name: 'Led Zeppelin', image: 'https://th.bing.com/th/id/R.b6a28bc16d4803f8c1cd7879b118609c?rik=0cD6hcaYPD2%2fQQ&pid=ImgRaw&r=0', genre: 'Classic Rock' },
    { id: 4, name: 'Queen', image: 'https://th.bing.com/th/id/R.3cc273fd87f02003c0e47e4da387f827?rik=Q5xaajN4aSRZ2A&pid=ImgRaw&r=0', genre: 'Rock' },
    { id: 5, name: 'Guns N\'Roses', image: 'https://th.bing.com/th/id/R.f3b93131dcd38ddbfd801369b11385d2?rik=rBNjZ3cgEr%2fNvg&riu=http%3a%2f%2fimages4.fanpop.com%2fimage%2fphotos%2f15300000%2fGuns-N-Roses-guns-n-roses-15303946-1280-960.jpg&ehk=PVdhPbyNQUjAmNu044sQv7Fh7Wwvg1DIT2HxFbAsYkU%3d&risl=&pid=ImgRaw&r=0', genre: 'Hard Rock' },
  ];
  
  const popularSongs = [
    { id: 1, title: 'Stairway to Heaven', artist: 'Led Zeppelin', album: 'Led Zeppelin IV', duration: '8:02', plays: '24.5M' },
    { id: 2, title: 'Bohemian Rhapsody', artist: 'Queen', album: 'A Night at the Opera', duration: '5:55', plays: '32.1M' },
    { id: 3, title: 'Sweet Child O\'Mine', artist: 'Guns N\'Roses', album: 'Appetite for Destruction', duration: '5:56', plays: '28.7M' },
    { id: 4, title: 'Enter Sandman', artist: 'Metallica', album: 'Metallica', duration: '5:32', plays: '22.3M' },
    { id: 5, title: 'Back in Black', artist: 'AC/DC', album: 'Back in Black', duration: '4:15', plays: '26.9M' },
  ];
  
  const newReleases = [
    { id: 1, title: 'Mind Like a Tree', artist: 'Scorpions', image: 'https://thf.bing.com/th?id=OIF.FfP7TY4fwpDCDspu%2bar%2fBg&r=0&cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3', year: '2025' },
    { id: 2, title: 'Red, White and Jersey', artist: 'Bon Jovi', image: 'https://tse3.mm.bing.net/th/id/OIF.5QzrlvbBJsHcd7czruZZBw?r=0&cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3', year: '2025' },
    { id: 3, title: 'The Emptiness Machine', artist: 'Linkin Park', image: 'https://lh3.googleusercontent.com/R-yqivSHsR8ZWpKMy2vplo6LEK-c0XVA7SzRRHR0eUYa-Gazo1VnbVnmN1ifymUOuCmW5yxjFlNv-rBv', year: '2024' },
    { id: 4, title: 'Today Song', artist: 'Foo Fighters', image: 'https://tse2.mm.bing.net/th/id/OIP.Hn1YBz1Rmj5p-t3JYIvQ6AHaHa?r=0&cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3', year: '2025' },
  ];

  return (
    <div className="pb-24"> {/* Extra padding at bottom for music player */}
      {/* Hero Section */}
      <section className="relative h-96 mb-12 rounded-xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent z-10"></div>
        <img 
          src="https://i.pinimg.com/736x/10/64/fb/1064fb57d6b81c40514e16ccfab30a94.jpg" 
          alt="Rock music banner" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex flex-col justify-center z-20 p-8 md:p-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Legendas del Rock 
          </h1>
          <p className="text-xl text-gray-200 mb-6 max-w-lg">
            Descubre a las mejores bandas del rock y la música más iconica
          </p>
          <button className="bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-8 rounded-full transition-colors w-fit">
            Descubre los Clásicos del Rock
          </button>
        </div>
      </section>

      {/* Featured Artists */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Artistas Destacados</h2>
          <Link to="/explore" className="text-green-500 hover:text-green-400 transition-colors">
            Ver Todos
          </Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {featuredArtists.map(artist => (
            <div key={artist.id} className="bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-700 transition-colors">
              <img 
                src={artist.image} 
                alt={artist.name} 
                className="w-full aspect-square object-cover"
              />
              <div className="p-4">
                <h3 className="text-white font-medium">{artist.name}</h3>
                <p className="text-gray-400 text-sm">{artist.genre}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Songs */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">Canciones Populares</h2>
        
        <div className="bg-gray-800 rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="border-b border-gray-700">
              <tr className="text-left text-gray-400">
                <th className="py-3 px-4">#</th>
                <th className="py-3 px-4">Titulo</th>
                <th className="py-3 px-4 hidden md:table-cell">Album</th>
                <th className="py-3 px-4 hidden md:table-cell">Duración</th>
                <th className="py-3 px-4 text-right">Reproducciones</th>
              </tr>
            </thead>
            <tbody>
              {popularSongs.map((song, index) => (
                <tr 
                  key={song.id} 
                  className="border-b border-gray-700 hover:bg-gray-700 transition-colors"
                >
                  <td className="py-3 px-4 text-gray-400">{index + 1}</td>
                  <td className="py-3 px-4">
                    <div>
                      <p className="text-white">{song.title}</p>
                      <p className="text-gray-400 text-sm">{song.artist}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-400 hidden md:table-cell">{song.album}</td>
                  <td className="py-3 px-4 text-gray-400 hidden md:table-cell">{song.duration}</td>
                  <td className="py-3 px-4 text-gray-400 text-right">{song.plays}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* New Releases */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-6">Lanzamientos</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {newReleases.map(album => (
            <div key={album.id} className="bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-700 transition-colors">
              <img 
                src={album.image} 
                alt={album.title} 
                className="w-full aspect-square object-cover"
              />
              <div className="p-4">
                <h3 className="text-white font-medium">{album.title}</h3>
                <p className="text-gray-400 text-sm">{album.artist} • {album.year}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;