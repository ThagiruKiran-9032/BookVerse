function SearchBar({
  searchTerm,
  onSearchChange,
  onSearchSubmit,
  placeholder = 'Search books by title or author...',
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(searchTerm);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="search-bar-form">
      <div className="search-input-wrapper">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={placeholder}
          className="search-input"
        />
        {searchTerm && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            className="clear-search-btn"
            title="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      <button type="submit" className="search-submit-btn">
        Search
      </button>
    </form>
  );
}

export default SearchBar;
