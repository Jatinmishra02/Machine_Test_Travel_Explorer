import axios from 'axios';

const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;
const UNSPLASH_API_URL = 'https://api.unsplash.com';

if (UNSPLASH_ACCESS_KEY === 'YOUR_UNSPLASH_ACCESS_KEY') {
  console.warn(
    '⚠️ Unsplash API key not configured!\n' +
    'Please set VITE_UNSPLASH_ACCESS_KEY in your .env file or update src/services/unsplashApi.js\n' +
    'Get your key at: https://unsplash.com/developers'
  );
}

export const getRandomPhoto = async (query = 'travel destination') => {
  try {
    const response = await axios.get(`${UNSPLASH_API_URL}/photos/random`, {
      params: {
        query,
        orientation: 'landscape',
        client_id: UNSPLASH_ACCESS_KEY,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching random photo:', error);
    return {
      urls: {
        full: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920',
        regular: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920',
      },
      user: { name: 'Unsplash' },
      id: 'fallback',
    };
  }
};

export const searchPhotos = async (query = 'travel', page = 1, perPage = 20) => {
  try {
    const response = await axios.get(`${UNSPLASH_API_URL}/search/photos`, {
      params: {
        query,
        page,
        per_page: perPage,
        client_id: UNSPLASH_ACCESS_KEY,
      },
    });
    return response.data.results || [];
  } catch (error) {
    console.error('Error searching photos:', error);
    return [];
  }
};

export const getTravelPhotos = async (page = 1, perPage = 20) => {
  const queries = ['beautiful destinations', 'nature travel', 'cityscape', 'beach paradise', 'mountain adventure'];
  const randomQuery = queries[Math.floor(Math.random() * queries.length)];
  return await searchPhotos(randomQuery, page, perPage);
};

