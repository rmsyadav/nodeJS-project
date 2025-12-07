const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// 🎭 Cast Subdocument Schema
const CastSchema = new Schema({
  id: { type: String, required: true },
  movie_id: { type: Number, required: true },
  name: { type: String, required: true },
  original_name: { type: String, required: true },
  popularity: { type: String, required: true },
  profile_path: { type: String, required: true },
  character: { type: String, required: true },
  created_at: { type: Date, default: null },
  updated_at: { type: Date, default: null }
}, { _id: false }); // Prevents auto-generating _id for each cast

// 🎬 Movie Schema
const MovieSchema = new Schema({
  id: { type: String, required: true },
  movie_id: { type: Number, required: true },
  original_title: { type: String, required: true },
  original_language: { type: String, required: true },
  overview: { type: String, required: true },
  popularity: { type: Number, required: true },
  poster_path: { type: String, required: true },
  backdrop_path: { type: String, required: true },
  release_date: { type: String, required: true },
  vote_average: { type: Number, required: true },
  vote_count: { type: Number, required: true },
  adult: { type: Number, required: true },
  created_at: { type: Date, default: null },
  updated_at: { type: Date, default: null },
  casts: { type: [CastSchema], required: true }
});

// 🚀 Export Model
module.exports = mongoose.model('Movie', MovieSchema);
