import { getMovieData  } from '../services/movieService.js';

export const getMovieInfo = async (req, res) => {
    try {
      const { title, year } = req.query;

      if (!title) {
        return res.status(400).json({
          success: false,
          error: 'Movie title is required. Use ?title=Movie+Name in query parameters.',
        });
      }

      const result = await getMovieData(title, year);

      if (result.success) {
        return res.status(200).json(result);
      } else {
        return res.status(404).json(result);
      }

    } catch (error) {
      return res.status(500).json({
        success: false,
        error: 'Internal server error',
        message: error.message
      });
    }
  }

export const  getMovieInfoPost = async (req, res) => {
    try {
      const { title, year } = req.body;

      if (!title) {
        return res.status(400).json({
          success: false,
          error: 'Movie title is required in request body.'
        });
      }

      const result = await getMovieData(title, year);
      
      if (result.success) {
        return res.status(200).json(result);
      } else {
        return res.status(404).json(result);
      }

    } catch (error) {
      console.error(error.message);
      // return res.status(500).json({
      //   success: false,
      //   error: 'Internal server error',
      //   message: error.message
      // });
    }
}

