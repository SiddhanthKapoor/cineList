const Movie = require('../models/Movie');

const addMovie = async (req, res) => {
  try {
    const { tmdbId, title, poster_path } = req.body;

    if (!tmdbId || !title || !poster_path) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const existingMovie = await Movie.findOne({ user: req.user.id, tmdbId });
    if (existingMovie) {
      return res.status(400).json({ message: 'Movie already in watchlist' });
    }
    
    const movie = new Movie({
      user: req.user.id,
      tmdbId,
      title,
      poster_path,
    });

    const savedMovie = await movie.save();
    res.status(201).json(savedMovie);

  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.find({ user: req.user.id });
    res.status(200).json(movies);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const deleteMovie = async (req, res) => {
  try {
    const { id } = req.params; 
    const movie = await Movie.findById(id);

    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    if (movie.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }
    
    await Movie.findByIdAndDelete(id);
    res.status(200).json({ message: 'Movie deleted successfully' });

  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const updateMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const { watched } = req.body;
    const movie = await Movie.findById(id);

    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    if (movie.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    const updatedMovie = await Movie.findByIdAndUpdate(id, { watched }, { new: true });
    res.status(200).json(updatedMovie);

  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = {
  addMovie,
  getAllMovies,
  deleteMovie,
  updateMovie,
};