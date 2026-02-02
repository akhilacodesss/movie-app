import "./App.css";
import { useState, useEffect, useCallback } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import SearchBar from "./components/SearchBar";
import FilterDropdown from "./components/FilterDropDown";
import MovieDetail from "./components/MovieDetail";
import MovieList from "./components/MovieList";

import { SearchMovie } from "./api";

function App() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const [filter, setFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [hasSearched, setHasSearched] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const moviesPerPage = 6;

  const handleSearch = useCallback(
    async (term, isUserSearch = true) => {
      try {
        setLoading(true);

        if (isUserSearch) {
          setHasSearched(true);
          setSearchTerm(term);
        }

        const data = await SearchMovie(term, filter);
        setMovies(data.Search || []);
        setCurrentPage(1);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    },
    [filter]
  );
  useEffect(() => {
    handleSearch("movies", false);
  }, [handleSearch]);

  const handleFilterChange = (filterValue) => {
    setFilter(filterValue);
  };

  const indexOfLastMovie = currentPage * moviesPerPage;
  const indexOfFirstMovie = indexOfLastMovie - moviesPerPage;
  const currentMovies = movies.slice(
    indexOfFirstMovie,
    indexOfLastMovie
  );

  const totalPages = Math.ceil(movies.length / moviesPerPage);
  const paginationNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    paginationNumbers.push(i);
  }

  if (loading) {
    return <h1 className="text-4xl">Loading movies...</h1>;
  }

  if (error) {
    return <h1 className="text-2xl text-red-600">Error: {error}</h1>;
  }

  return (
    <Router>
      <header className="sticky top-0 bg-gray-400 flex flex-wrap gap-5 justify-between p-5 mb-10 z-50">
        <h1 className="text-4xl font-extrabold">
          The Movie Application
        </h1>

        <SearchBar onSearch={handleSearch} />

        <FilterDropdown onFilterChange={handleFilterChange} />
      </header>

      <main>
        <div className="mx-10">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  {hasSearched && searchTerm !== "movies" && (
                    <button
                      onClick={() => {
                        setHasSearched(false);
                        setSearchTerm("");
                        handleSearch("movies", false);
                      }}
                      className="mb-4 px-4 py-2 bg-gray-600 text-white rounded"
                    >
                      Go Back
                    </button>
                  )}

                  <MovieList movies={currentMovies} />

                  {movies.length > 0 && (
                    <div className="flex">
                      {paginationNumbers.map((pageNumber) => (
                        <button
                          key={pageNumber}
                          onClick={() =>
                            setCurrentPage(pageNumber)
                          }
                          className={`py-2 px-3 rounded my-4 mx-2 ${
                            currentPage === pageNumber
                              ? "bg-blue-500"
                              : "bg-gray-500"
                          }`}
                        >
                          {pageNumber}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              }
            />

            <Route
              path="/movie/:id"
              element={<MovieDetail />}
            />
          </Routes>
        </div>
      </main>
    </Router>
  );
}

export default App;
