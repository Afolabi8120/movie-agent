import axios from 'axios';

class OMDBClient {
  constructor() {
    this.apiKey = process.env.OMDB_API_KEY;
    this.baseURL = 'http://www.omdbapi.com/';
  }

  async searchMovie(title, year = null) {
    try {
      const params = {
        t: title,
        apikey: this.apiKey,
        plot: 'full'
      };

      if (year) {
        params.y = year;
      }

      const response = await axios.get(this.baseURL, { params });
      
      if (response.data.Response === 'False') {
        throw new Error(response.data.Error || 'Movie not found');
      }

      return this.formatMovieData(response.data);
    } catch (error) {
      console.error('OMDB API Error:', error.message);
      throw new Error(`Failed to fetch movie data: ${error.message}`);
    }
  }

  formatMovieData(movie) {
    return {
      basicInfo: {
        title: movie.Title,
        year: movie.Year,
        rated: movie.Rated,
        released: movie.Released,
        runtime: movie.Runtime,
        genre: movie.Genre,
        type: movie.Type
      },
      creative: {
        director: movie.Director,
        writer: movie.Writer,
        actors: movie.Actors,
        plot: movie.Plot
      },
      technical: {
        language: movie.Language,
        country: movie.Country
      },
      ratings: {
        imdb: {
          rating: movie.imdbRating,
          votes: movie.imdbVotes,
          id: movie.imdbID
        },
        metacritic: movie.Metascore,
        allRatings: movie.Ratings || []
      },
      awards: movie.Awards,
      boxOffice: movie.BoxOffice,
      poster: movie.Poster,
      production: movie.Production
    };
  }

  formatForDisplay(movieData) {
    const { basicInfo, creative, technical, ratings, awards, boxOffice } = movieData;

    return `
🎬 ${basicInfo.title} (${basicInfo.year})

📋 Basic Information:
   • Rated: ${basicInfo.rated}
   • Runtime: ${basicInfo.runtime}
   • Genre: ${basicInfo.genre}
   • Released: ${basicInfo.released}
   • Type: ${basicInfo.type}

🎭 Cast & Crew:
   • Director: ${creative.director}
   • Writers: ${creative.writer}
   • Actors: ${creative.actors}

📖 Plot:
   ${creative.plot}

🌍 Production Details:
   • Language: ${technical.language}
   • Country: ${technical.country}

⭐ Ratings:
   • IMDB: ${ratings.imdb.rating}/10 (${ratings.imdb.votes} votes)
   • Metacritic: ${ratings.metacritic || 'N/A'}
   ${ratings.allRatings.map(rating => `   • ${rating.Source}: ${rating.Value}`).join('\n')}

🏆 Awards: ${awards}

💰 Box Office: ${boxOffice || 'N/A'}
    `.trim();
  }
}

export const omdbClient = new OMDBClient();
