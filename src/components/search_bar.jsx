import { useRef } from 'react';

const ENTER_KEY = 13;

export default function SearchBar({ initialQuery = '', onSearch }) {
  const inputRef = useRef(null);

  const handleSearch = () => {
    if (onSearch) onSearch(inputRef.current.value);
  };

  return (
    <div className="flex">
      <input
        ref={inputRef}
        defaultValue={initialQuery}
        className="w-10/12 bg-theme-gray/50 h-16 rounded-lg border-0 hover:border-0 p-4 mr-4 alpha-70
                 text-2xl text-theme-white"
        onKeyDown={(e) => e.keyCode === ENTER_KEY && handleSearch()}
        type="text"
        placeholder="What do you want to watch?"
      />
      <button
        className="w-2/12 h-16 p-4 bg-theme-red text-center text-theme-white text-2xl rounded-lg"
        onClick={handleSearch}
      >
        Search
      </button>
    </div>
  );
}
