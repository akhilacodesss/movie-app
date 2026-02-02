import { Link } from "react-router-dom";

function MovieList({ movies }) {
  if (movies.length === 0) {
    return <h1 className="text-xl text-red-600">No movies found</h1>;
  }

  return (
    <div className="flex flex-wrap gap-10">
      {movies.map((movie) => (
        <Link to={`/movie/${movie.imdbID}`} key={movie.imdbID}>
          <div className="cursor-pointer hover:scale-105 transition">
            <img src={movie.Poster} alt={movie.Title || "Movie poster"} className="w-60 h-96"/>

            <h2>{movie.Title}</h2>
            <p>{movie.Year}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default MovieList;
