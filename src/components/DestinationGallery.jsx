import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getTravelPhotos, searchPhotos } from '../services/unsplashApi';
import SkeletonLoader from './SkeletonLoader';
import './DestinationGallery.css';

const DestinationGallery = ({ searchQuery }) => {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchDestinations = async () => {
      setLoading(true);
      try {
        const photos = searchQuery
          ? await searchPhotos(searchQuery, 1, 20)
          : await getTravelPhotos(1, 20);
        setDestinations(photos);
      } catch (error) {
        console.error('Error fetching destinations:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
    setPage(1);
  }, [searchQuery]);

  const loadMore = async () => {
    try {
      const nextPage = page + 1;
      const photos = searchQuery
        ? await searchPhotos(searchQuery, nextPage, 20)
        : await getTravelPhotos(nextPage, 20);
      setDestinations((prev) => [...prev, ...photos]);
      setPage(nextPage);
    } catch (error) {
      console.error('Error loading more destinations:', error);
    }
  };

  const handleCardClick = (destination) => {
    setSelectedDestination(destination);
  };

  const closeModal = () => {
    setSelectedDestination(null);
  };

  return (
    <section id="gallery" className="destination-gallery">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="gallery-title"
        >
          {searchQuery ? `Search Results for "${searchQuery}"` : 'Popular Destinations'}
        </motion.h2>

        {loading ? (
          <div className="gallery-grid">
            {[...Array(12)].map((_, index) => (
              <SkeletonLoader key={index} className="card-skeleton" />
            ))}
          </div>
        ) : destinations.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="no-results"
          >
            <p>No destinations found. Try a different search term.</p>
          </motion.div>
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="gallery-grid"
            >
              <AnimatePresence>
                {destinations.map((destination, index) => (
                  <DestinationCard
                    key={destination.id}
                    destination={destination}
                    index={index}
                    onClick={() => handleCardClick(destination)}
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            {destinations.length >= 20 && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={loadMore}
                className="load-more-btn"
              >
                Load More
              </motion.button>
            )}
          </>
        )}

        {selectedDestination && (
          <DestinationModal
            destination={selectedDestination}
            onClose={closeModal}
          />
        )}
      </div>
    </section>
  );
};

const DestinationCard = ({ destination, index, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ scale: 1.05, zIndex: 10 }}
      className="destination-card"
      onClick={onClick}
    >
      <div className="card-image-container">
        <img
          src={destination.urls.regular}
          alt={destination.alt_description || 'Travel destination'}
          loading="lazy"
        />
        <div className="card-overlay">
          <div className="card-info">
            <h3 className="card-title">
              {destination.alt_description
                ? destination.alt_description
                    .split(' ')
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(' ')
                : 'Beautiful Destination'}
            </h3>
            <p className="card-photographer">
              Photo by {destination.user.name}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const DestinationModal = ({ destination, onClose }) => {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="modal-overlay"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="modal-content"
          onClick={(e) => e.stopPropagation()}
        >
          <button className="modal-close" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M18 6L6 18M6 6L18 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <div className="modal-image-container">
            <img
              src={destination.urls.full}
              alt={destination.alt_description || 'Travel destination'}
            />
          </div>

          <div className="modal-details">
            <h2 className="modal-title">
              {destination.alt_description
                ? destination.alt_description
                    .split(' ')
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(' ')
                : 'Beautiful Destination'}
            </h2>

            <div className="modal-info-grid">
              <div className="modal-info-item">
                <span className="info-label">Photographer</span>
                <span className="info-value">{destination.user.name}</span>
              </div>

              <div className="modal-info-item">
                <span className="info-label">Likes</span>
                <span className="info-value">{destination.likes.toLocaleString()}</span>
              </div>

              <div className="modal-info-item">
                <span className="info-label">Views</span>
                <span className="info-value">
                  {destination.views ? destination.views.toLocaleString() : 'N/A'}
                </span>
              </div>

              <div className="modal-info-item">
                <span className="info-label">Downloads</span>
                <span className="info-value">
                  {destination.downloads ? destination.downloads.toLocaleString() : 'N/A'}
                </span>
              </div>
            </div>

            {destination.description && (
              <p className="modal-description">{destination.description}</p>
            )}

            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="modal-link"
            >
              View on Unsplash
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default DestinationGallery;

