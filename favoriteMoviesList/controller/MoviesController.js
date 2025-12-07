const express = require ('express');
const { getMovies, getMovieById, saveMovie, updateMovie,deleteMovieById } = require('../service/MovieControllerHandler');

const moviesController = express.Router();

moviesController.get ('/list', getMovies);

moviesController.get ('/:movie_id', getMovieById);

moviesController.post ('/save', saveMovie);

moviesController.put ('/:id', updateMovie);

moviesController.delete ('/:id', deleteMovieById);

module.exports = moviesController;
