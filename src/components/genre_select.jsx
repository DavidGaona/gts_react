
export default function GenreSelect({ genres, selectedGenre, onSelect }) {

  return (
    <div className="flex flex-row space-x-6">
      { genres.map(genre => (
        <button className={`text-theme-white text-lg 
                          ${genre === selectedGenre ? 'border-b-2 border-theme-red' : ''}`}
                onClick={() => onSelect(genre)}>
          {genre}
        </button>
      ))}
    </div>
  );
}
