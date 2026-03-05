import React from 'react'
import './About.css'

export const About = () => {
  return (
    <div className="about-container">
      <h1>🎬 About MovieZone</h1>
      <p>
        Welcome to <strong>CineScope</strong> – your one-stop destination to explore the world of cinema!
        We bring you information about the latest movies, ratings, trailers, and more.
      </p>

      <div className="about-section">
        <h2>💡 What You Can Do:</h2>
        <ul>
          <li>🔍 Browse trending and popular movies</li>
          <li>📊 View ratings, release dates, and overviews</li>
          <li>🎞️ Watch official trailers</li>
          <li>📁 View detailed movie information</li>
        </ul>
      </div>

      <div className="about-section">
        <h2>🔧 Tech Stack:</h2>
        <ul>
          <li>⚛️ React JS</li>
          <li>🎥 TMDB API</li>
          <li>💅 Custom CSS for UI styling</li>
        </ul>
      </div>

      <p className="thank-you">Thanks for visiting CineScope. Enjoy your movie discovery journey! 🍿</p>
    </div>
  )
}
