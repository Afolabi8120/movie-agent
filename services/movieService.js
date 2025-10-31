import { omdbClient } from '../utils/omdbClient.js';

export const getMovieData = async (title, year = null) => {
    try {
      if (!title || title.trim() === '') {
        throw new Error('Movie title is required');
      }

      console.log(`Searching for: "${title}"${year ? ` (${year})` : ''}`);

      const movieData = await omdbClient.searchMovie(title, year);
      const formattedResponse = omdbClient.formatForDisplay(movieData);

      return {
        success: true,
        data: {
          raw: movieData,
          formatted: formattedResponse,
          summary: {
            title: movieData.basicInfo.title,
            year: movieData.basicInfo.year,
            rating: movieData.ratings.imdb.rating,
            runtime: movieData.basicInfo.runtime
          }
        },
        timestamp: new Date().toISOString()
      };

    } catch (error) {
      console.error('Service Error:', error.message);
      
      return {
        success: false,
        error: error.message,
        suggestions: [
          'Check the movie title for typos',
          'Try including the release year for more accurate results',
          'Some movies might not be available in the database'
        ],
        timestamp: new Date().toISOString()
      };
    }
}
  
