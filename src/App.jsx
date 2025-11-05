import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import DestinationGallery from './components/DestinationGallery';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (query) => {
    setSearchQuery(query);
    setTimeout(() => {
      const galleryElement = document.querySelector('.destination-gallery');
      if (galleryElement) {
        galleryElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  return (
    <div className="App">
      <Header />
      <Hero onSearch={handleSearch} />
      <DestinationGallery searchQuery={searchQuery} />
      <Footer />
    </div>
  );
}

export default App;

