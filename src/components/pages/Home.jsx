import React from 'react';
import './Home.css';

const trendingMovies = [
  {
    title: 'Inception',
    poster: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg',
  },
  {
    title: 'The Batman',
    poster: 'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg',
  },
  {
    title: 'Avatar: The Way of Water',
    poster: 'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg',
  },
  {
    title: 'Oppenheimer',
    poster: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
  },
];

export default function Home() {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay text-center">
          <h1>Stream Your Favorite Movies</h1>
          <p>Explore top-rated films and discover new favorites today.</p>
          <button className="hero-btn">Browse Now</button>
        </div>
      </section>

      {/* Trending Movies */}
      <section className="trending section">
        <h2 className="section-title">🔥 Trending Now</h2>
        <div className="movie-grid">
          {trendingMovies.map((movie, i) => (
            <div className="movie-card" key={i}>
              <img src={movie.poster} alt={movie.title} />
              <div className="movie-title">{movie.title}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Genres */}
      <section className="genres section">
        <h2 className="section-title">🎬 Genres</h2>
        <div className="genre-grid">
          {['Action', 'Drama', 'Comedy', 'Horror', 'Sci-Fi', 'Romance'].map((genre, i) => (
            <div className="genre-card" key={i}>
              {genre}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
