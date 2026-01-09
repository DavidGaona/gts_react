import Counter from '../components/counter.js'
import SearchBar from "../components/search_bar.jsx";
import MovieBrowser from "../components/movie_browser.jsx";

export default function Home() {
  // if (state === states.LOADING) {
  //   return (
  //     <div className="Flex flex-col space-y-4 h-screen w-screen bg-theme-dark">
  //       <h1>Loading...</h1>
  //     </div>
  //   );
  // }


  return (
    <div className="Flex flex-col space-y-4 h-screen w-screen bg-theme-dark">
      {
        // <Counter initialValue={0}/>
      }
      <div className="px-40 py-32">
        <button className="absolute top-8 right-16 text-2xl bg-theme-gray/25 hover:bg-theme-gray/50
                         text-theme-red p-4 rounded-lg">
          + ADD MOVIE
        </button>
        <h1 className="mb-16 text-4xl text-theme-white">FIND YOUR MOVIE</h1>
        <SearchBar/>
      </div>

      <MovieBrowser/>
    </div>

)}
