const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  tmdbId: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  poster_path: {
    type: String,
    required: true,
  },
  watched: {
    type: Boolean,
    default: false,
  }
}, {
  timestamps: true
});

// A user cannot have two movies with the same tmdbId
movieSchema.index({ user: 1, tmdbId: 1 }, { unique: true });

module.exports = mongoose.model('Movie', movieSchema);