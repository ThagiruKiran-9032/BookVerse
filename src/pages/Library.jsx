import { useState, useEffect, useCallback, useMemo } from 'react';
import BookCard from '../components/common/BookCard';
import SearchBar from '../components/common/SearchBar';
import Loading from '../components/common/Loading';
import BookDetailsModal from '../components/common/BookDetailsModal';
import { fetchAllLibraryData, searchBooksByQuery, deduplicateBooks } from '../services/bookService';

const CATEGORIES = [
  { id: 'all', label: 'All Books' },
  { id: 'fiction', label: 'Fiction' },
  { id: 'fantasy', label: 'Fantasy' },
  { id: 'science', label: 'Science' },
  { id: 'history', label: 'History' },
  { id: 'romance', label: 'Romance' },
  { id: 'technology', label: 'Technology' },
];

function Library() {
  const [libraryStore, setLibraryStore] = useState({});
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedBookForDetails, setSelectedBookForDetails] = useState(null);

  // Initial load: fetch books across all categories from Open Library API
  const initLibraryData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchAllLibraryData();
      setLibraryStore(data);
    } catch (err) {
      setError('Failed to fetch books from Open Library API. Please check your network connection.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    initLibraryData();
  }, [initLibraryData]);

  // Execute API Search if query is entered
  const executeSearch = useCallback(async (query) => {
    const cleanTerm = query.trim();
    if (!cleanTerm) {
      setSearchResults(null);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const results = await searchBooksByQuery(cleanTerm, 30);
      setSearchResults(results);
    } catch (err) {
      setError(`Failed to search Open Library for "${cleanTerm}". Please try again.`);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounced search trigger when typing
  useEffect(() => {
    const cleanTerm = searchTerm.trim();
    if (!cleanTerm) {
      setSearchResults(null);
      return;
    }

    const timer = setTimeout(() => {
      executeSearch(cleanTerm);
    }, 450);

    return () => clearTimeout(timer);
  }, [searchTerm, executeSearch]);

  // Category tab selection handler
  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId);
  };

  // Explicit Search Form Submission
  const handleSearchSubmit = (query) => {
    setSearchTerm(query);
    executeSearch(query);
  };

  // Get current category books pool from store
  const currentCategoryPool = useMemo(() => {
    const rawList = libraryStore[selectedCategory] || [];
    return deduplicateBooks(rawList);
  }, [libraryStore, selectedCategory]);

  // Displayed books: either API Search Results or Category Pool filtered locally
  const displayedBooks = useMemo(() => {
    const cleanTerm = searchTerm.trim().toLowerCase();

    // If global API search results exist, display them
    if (searchResults !== null) {
      return searchResults;
    }

    // Filter current category pool locally
    if (!cleanTerm) {
      return currentCategoryPool;
    }

    const matches = currentCategoryPool.filter((book) => {
      const titleMatch = book.title ? book.title.trim().toLowerCase().includes(cleanTerm) : false;
      const authorMatch = book.author ? book.author.trim().toLowerCase().includes(cleanTerm) : false;
      return titleMatch || authorMatch;
    });

    return deduplicateBooks(matches);
  }, [searchResults, currentCategoryPool, searchTerm]);

  return (
    <div className="page-container">
      <div className="library-header">
        <h1>My Library 📚</h1>
        <p>Explore thousands of public domain books fetched live from Open Library API.</p>
      </div>

      <div className="library-toolbar">
        {/* Controlled SearchBar */}
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={(val) => {
            setSearchTerm(val);
            if (!val.trim()) setSearchResults(null);
          }}
          onSearchSubmit={handleSearchSubmit}
          placeholder="Search books by title or author name..."
        />

        {/* Controlled Category Tabs */}
        <div className="category-tabs">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategorySelect(cat.id)}
              className={`category-tab ${selectedCategory === cat.id ? 'active' : ''}`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {error && <div className="error-banner">{error}</div>}

      {loading ? (
        <Loading
          message={
            searchTerm.trim()
              ? `Searching Open Library for "${searchTerm.trim()}"...`
              : `Loading ${selectedCategory === 'all' ? 'All Books' : selectedCategory}...`
          }
        />
      ) : displayedBooks.length > 0 ? (
        <div className="books-grid">
          {displayedBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onViewDetails={(b) => setSelectedBookForDetails(b)}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3>No books found</h3>
          <p>
            No books matched your search "{searchTerm.trim()}" in{' '}
            {selectedCategory === 'all' ? 'All Books' : selectedCategory}.
          </p>
        </div>
      )}

      {/* Book Details & Read Book Modal */}
      {selectedBookForDetails && (
        <BookDetailsModal
          book={selectedBookForDetails}
          onClose={() => setSelectedBookForDetails(null)}
        />
      )}
    </div>
  );
}

export default Library;
