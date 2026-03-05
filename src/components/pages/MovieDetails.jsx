import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import "./Movie.css"

export const MovieDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [movie, setMovie] = useState(null)
  const [trailerUrl, setTrailerUrl] = useState('')

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkMzc4N2MxYjQ3OGYyMjJkMTk4NGJlM2EyODE3ZmUxNSIsIm5iZiI6MTc0NDM2NTM3MS4zNiwic3ViIjoiNjdmOGU3M2JkM2FiN2Q3YThiYWQ4YWJjIiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.gZ4mIhlae8gzNyEIhEx7m-RHYJTwSiSH91uxNyS_yHA'
    }
  }

  useEffect(() => {
    // Fetch movie details
    fetch(`https://api.themoviedb.org/3/movie/${id}`, options)
      .then(res => res.json())
      .then(res => setMovie(res))
      .catch(err => console.error(err))

    // Fetch trailer video
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?api_key=d3787c1b478f222d1984be3a2817fe15`, options)
      .then(res => res.json())
      .then(res => {
        const trailer = res.results.find(
          video => video.type === 'Trailer' && video.site === 'YouTube'
        )
        if (trailer) {
          setTrailerUrl(`https://www.youtube.com/embed/${trailer.key}`)
        }
      })
      .catch(err => console.error(err))
  }, [id])

  if (!movie) return <p className="p-6">Loading...</p>

  return (
    <div className="movie-details">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />

      <div className="text">
        <h1>{movie.title}</h1>
        <p><strong>Release Date:</strong> {movie.release_date}</p>
        <p><strong>Rating:</strong> {movie.vote_average} / 10</p>
        <p><strong>Overview:</strong> {movie.overview}</p>

        <button
          className="back-button"
          onClick={() => navigate('/movies')}
        >
          Back to Movies
        </button>
      </div>

      {trailerUrl && (
        <div className="trailer">
          <h2>🎞️ Trailer</h2>
          <iframe
            width="100%"
            height="400"
            src={trailerUrl}
            title="Movie Trailer"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}
    </div>
  )
}