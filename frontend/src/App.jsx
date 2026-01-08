import { useState } from 'react';
import { recommendMovies } from './api';
import './App.css';

function App() {
  const [prompt, setPrompt] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!prompt.trim()) {
      setError('Please enter your movie preferences');
      return;
    }

    setLoading(true);
    setError(null);
    setMovies([]);

    try {
      const data = await recommendMovies(prompt);
      setMovies(data.movies || []);
    } catch (err) {
      setError(err.message || 'Failed to get movie recommendations');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1>🎬 Movie Recommendation App</h1>
        <p className="subtitle">Tell us what you like, and we'll recommend movies for you!</p>
        
        <form onSubmit={handleSubmit} className="form">
          <div className="input-group">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., I like action movies with superheroes"
              className="input"
              disabled={loading}
            />
            <button 
              type="submit" 
              className="submit-btn"
              disabled={loading}
            >
              {loading ? 'Loading...' : 'Get Recommendations'}
            </button>
          </div>
        </form>

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Finding the perfect movies for you...</p>
          </div>
        )}

        {error && (
          <div className="error">
            <p>⚠️ {error}</p>
          </div>
        )}

        {movies.length > 0 && (
          <div className="movies-container">
            <h2>Recommended Movies:</h2>
            <ul className="movies-list">
              {movies.map((movie, index) => (
                <li key={index} className="movie-item">
                  <span className="movie-number">{index + 1}</span>
                  <span className="movie-title">{movie}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
