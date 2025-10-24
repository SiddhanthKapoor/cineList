const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { 
  addMovie, 
  getAllMovies, 
  deleteMovie, 
  updateMovie 
} = require('../controllers/movieController');

router.route('/')
  .post(protect, addMovie)
  .get(protect, getAllMovies);

router.route('/:id')
  .delete(protect, deleteMovie)
  .patch(protect, updateMovie);

module.exports = router;