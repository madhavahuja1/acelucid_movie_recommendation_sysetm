import mongoose from 'mongoose';

const movieRequestSchema = new mongoose.Schema({
  user_input: {
    type: String,
    required: true
  },
  recommended_movies: {
    type: [String],
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

const MovieRequest = mongoose.model('MovieRequest', movieRequestSchema);

export default MovieRequest;
