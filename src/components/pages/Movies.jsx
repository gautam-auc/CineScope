import React, { useEffect, useState } from 'react'
import "./Movie.css"
import { useNavigate } from 'react-router'

export const Movies = () => {
  const [movies, setMovies] = useState([])
  const navigate = useNavigate()

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization:
        'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkMzc4N2MxYjQ3OGYyMjJkMTk4NGJlM2EyODE3ZmUxNSIsIm5iZiI6MTc0NDM2NTM3MS4zNiwic3ViIjoiNjdmOGU3M2JkM2FiN2Q3YThiYWQ4YWJjIiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.gZ4mIhlae8gzNyEIhEx7m-RHYJTwSiSH91uxNyS_yHA'
    }
  }

  useEffect(() => {
    fetch('https://api.themoviedb.org/3/discover/movie?api_key=d3787c1b478f222d1984be3a2817fe15', options)
      .then(res => res.json())
      .then(res => setMovies(res.results || []))
      .catch(err => console.error(err))
  }, [])

  console.log(movies)


  return (
    <div className="movie-container">
      <div className="movies">
        {movies.map((movie) => (
          <div className="movie-card" key={movie.id} onClick={() => navigate(`/movies/${movie.id}`)}>
            <div className="image-card">
              <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={`${movie.title}`} />
            </div>
            <div className="text-card">
              <h3 id='title'>{movie.title}</h3>
              <p id='release-date'>{movie.release_date}</p>
              <p id='rating'>{movie.vote_average}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}