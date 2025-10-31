import { Router } from 'express';
import { getMovieInfo, getMovieInfoPost } from '../controllers/movieController.js';

const movieRouter = Router();

movieRouter.post('/search', getMovieInfoPost);

movieRouter.get('/search', getMovieInfo);

export default movieRouter;
