import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import BookCard from '../components/common/BookCard';
import SearchBar from '../components/common/SearchBar';
import BookDetailsModal from '../components/common/BookDetailsModal';

function Favorites() {
  const { favorites } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBookForDetails, setSelectedBookForDetails] = useState(null);

  const filteredFavorites = favorites.filter((book) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      book.title.toLowerCase().includes(term) ||
      book.author.toLowerCase().includes(term)
    );
  });

  return (
    <div className="page-container">
      <div className="favorites-header">
        <h1>My Favorites ⭐</h1>
        <p>Your curated collection of favorited books ({favorites.length} saved)</p>
      </div>

      {favorites.length > 0 && (
        <div className="library-toolbar">
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            placeholder="Search within your saved favorites..."
          />
        </div>
      )}

      {favorites.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">⭐</div>
          <h3>No Favorites Added Yet</h3>
          <p>Explore the library and click the star icon on any book to add it to your favorites!</p>
          <Link to="/library" className="card-link-btn" style={{ marginTop: '1rem' }}>
            Browse Books in Library &rarr;
          </Link>
        </div>
      ) : filteredFavorites.length > 0 ? (
        <div className="books-grid">
          {filteredFavorites.map((book) => (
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
          <h3>No matching favorites</h3>
          <p>No favorited books match your search term "{searchTerm}".</p>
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

export default Favorites;
