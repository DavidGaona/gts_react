
export default function MovieCard({ title, poster_path, release_date, genres }) {
  return (
    <div className="flex flex-col">
      <img
        src={poster_path}
        alt={title}
        className="w-full aspect-[2/3] object-cover rounded-lg mb-3"
      />
      <div className="flex justify-between items-start mb-1">
        <h3 className="text-gray-300 font-semibold text-lg mr-2">{title}</h3>
        <span className="text-gray-400 text-xs border border-gray-400 px-2 py-1 rounded">
          {release_date.slice(0, 4)}
        </span>
      </div>
      <p className="text-gray-400 text-sm truncate">{genres.join(", ")}</p>
    </div>
  );
}
