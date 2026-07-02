const SearchBar = ({ search, setSearch }) => {
  return (
    <input
      type="text"
      placeholder="Buscar personaje..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="border p-2 m-4 rounded"
    />
  );
};

export default SearchBar;