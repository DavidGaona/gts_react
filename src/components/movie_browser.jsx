import MovieCard from "./movie_card.jsx";
import {useEffect, useState} from "react";
import GenreSelect from "./genre_select.jsx";

const states = Object.freeze({
  "OK": 0,
  "LOADING": 1,
  "ERROR": 2,
});

const GENRES = ['ALL', 'DOCUMENTARY', 'COMEDY', 'HORROR', 'CRIME'];

const PAGE_SIZE = 50;

export default function MovieBrowser() {
  const [moviesFound, setMoviesFound] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedGenre, setSelectedGenre] = useState(GENRES[0]);
  const [movies, setMovies] = useState([]);
  const [sortBy, setSortBy] = useState("release_date");
  const [state, setState] = useState(states.LOADING);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const params = new URLSearchParams({
          limit: PAGE_SIZE,
          offset: currentPage * PAGE_SIZE,
          sortBy: sortBy,
          sortOrder: "desc",
        });

        if (selectedGenre !== GENRES[0]) {
          params.append("genre", selectedGenre);
        }

        const response = await fetch(`http://localhost:4000/movies?${params}`);
        const data = await response.json();
        setMoviesFound(data.totalAmount)
        setMovies(data.data);
      } catch (e) {
        // ToDo implement propper logging
        console.error(e);
        setState(states.ERROR);
      } finally {
        setState(states.OK);
      }
    };

    fetchMovies();
  }, [selectedGenre, currentPage, sortBy]);

  const totalPages = Math.ceil(moviesFound / PAGE_SIZE);

  const formatToSnakeCase = (str) => {
    return str.toLowerCase().replace(/ /g, '_');
  }

  const handleSortChange = (e) => {
    setSortBy(formatToSnakeCase(e.target.value));
  }

  const handlePageChange = (e) => {
    if (e.target.textContent === "<<") setCurrentPage(0);
    if (e.target.textContent === "<" ) setCurrentPage(Math.max(currentPage - 1, 0));
    if (e.target.textContent === ">" ) setCurrentPage(Math.min(currentPage + 1, totalPages - 1));
    if (e.target.textContent === ">>") setCurrentPage(totalPages - 1);
  }

  const handlePageNumber = (e) => {
    setCurrentPage(Number(e.target.textContent) - 1);
  };

  if (state === states.ERROR) {
    // ToDo return error component
    return <div>Error loading movies</div>;
  }

  let buttonNumbers = [];
  if (totalPages >= 5) {
    if (currentPage + 1 < 4) {
      buttonNumbers = [1, 2, 3, 4, 5];
    } else if (currentPage >= totalPages - 4) {
      buttonNumbers = [totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    } else {
      buttonNumbers = [
        currentPage - 1, currentPage,
        currentPage + 1, // This due to index starting at 0 vs page at 1
        currentPage + 2, currentPage + 3
      ];
    }
  } else {
    for (let i = 0; i < totalPages; i++) {
      buttonNumbers.push(i + 1);
    }
  }

  return <div className="flex flex-col bg-theme-darker p-8">
    <div className="flex flex-row justify-between pb-8">
      <GenreSelect
        genres={GENRES}
        selectedGenre={'ALL'}
        onSelect={(genre) => { setSelectedGenre(genre); console.log(genre) }}
      />

      <div className="flex items-center space-x-6 justify-center text-lg">
        <p className="text-theme-gray">SORT BY</p>
        <select
          className="bg-transparent text-theme-white border-0 outline-none cursor-pointe"
          onChange={handleSortChange}
        >
          <option className="bg-theme-gray border-0">RELEASE DATE</option>
          <option className="bg-theme-gray border-0">VOTE AVERAGE</option>
          <option className="bg-theme-gray border-0">RUNTIME</option>
          <option className="bg-theme-gray border-0">REVENUE</option>
          <option className="bg-theme-gray border-0">BUDGET</option>
        </select>
      </div>
    </div>

    <p className="pb-8 text-xl text-theme-white"><span className="font-bold">{moviesFound}</span> movies found</p>

    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {movies.map((movie) => (
        <MovieCard key={movie.id} {...movie} />
      ))}
    </div>

    <div className="flex flex-row justify-center gap-x-2 mt-3 pt-3 border-t-2 border-theme-gray/50
                    text-lg text-gray-300">
      <button className="w-16 h-14 flex items-center justify-center rounded-lg bg-theme-dark" onClick={handlePageChange}>&lt;&lt;</button>
      <button className="w-16 h-14 flex items-center justify-center rounded-lg bg-theme-dark" onClick={handlePageChange}>&lt;</button>
      {buttonNumbers.map(n =>
        <button
          key={n}
          className={`w-16 h-14 flex items-center justify-center rounded-lg bg-theme-dark 
                    ${n === currentPage + 1 ? 
                     '!border-2 !border-theme-white text-theme-white' : 'text-gray-300'}`}
          onClick={handlePageNumber}
          autoFocus={n === currentPage + 1}
        >
          {n}
        </button>
      )}
      <button className="w-16 h-14 flex items-center justify-center rounded-lg bg-theme-dark" onClick={handlePageChange}>&gt;</button>
      <button className="w-16 h-14 flex items-center justify-center rounded-lg bg-theme-dark" onClick={handlePageChange}>&gt;&gt;</button>
    </div>

  </div>;
}
