const express = require('express');

const {
  searchMovies,
  getMovieDetails
} = require('../controllers/movieController');


const movieRouter = express.Router();

// Routes

/**
 * GET /api/movies/
 */
movieRouter.get('/', (req, res) => {
    res.send('Sending all movies...')
});

// TODO: ===============================================
/**
 * GET /api/movies/search
 */
movieRouter.get('/search', searchMovies );

/**
 * GET /api/movies/:id
 */
movieRouter.get('/:id', getMovieDetails );





module.exports = movieRouter