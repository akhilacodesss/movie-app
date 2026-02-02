import { useState, useEffect } from "react";
import { MovieDetails as fetchMovieDetails } from "../api";
import { useParams, useNavigate } from "react-router-dom";

function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getMovieDetails = async () => {
      try {
        const data = await fetchMovieDetails(id);
        setMovie(data);
      } catch (error) {
        setError("Failed to fetch movie details");
      }
    };
    getMovieDetails();
  }, [id]);

  if (error) return <h1 className="text-2xl text-red-600">{error}</h1>;
  if (!movie) return <h1 className="text-4xl text-center">Loading...</h1>;

  return (
    <div className="p-4">
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 bg-gray-500 text-white rounded"
        >
          Go Back
        </button>
      </div>

      <div className="flex">
        <img src={movie.Poster} alt={movie.Title || "Movie poster" } className="mr-10"/>
        <div>
          <h1 className="text-4xl">{movie.Title}</h1>
          <p className="mt-4">Year: {movie.Year}</p>
          <p className="mt-4">Plot: {movie.Plot}</p>
          <p className="mt-4">Actors: {movie.Actors}</p>
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;
