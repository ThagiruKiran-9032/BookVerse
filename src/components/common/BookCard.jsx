import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';

function BookCard({ book, onViewDetails }) {
  const { toggleFavorite, isFavorite } = useAuth();
  const favorited = isFavorite(book.id);
  const [imageError, setImageError] = useState(false);

  const handleCardClick = () => {
    if (onViewDetails) {
      onViewDetails(book);
    }
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    toggleFavorite(book);
  };

  const hasValidCover = book.coverUrl && !imageError;

  return (
    <div className="book-card" onClick={handleCardClick} title="Click to View Book Details">
      <div className="book-cover-container">
        {hasValidCover ? (
          <img
            src={book.coverUrl}
            alt={book.title}
            className="book-cover-img"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="book-cover-placeholder">
            <span className="placeholder-icon">📖</span>
            <span className="placeholder-title">{book.title}</span>
          </div>
        )}

        <button
          onClick={handleFavoriteClick}
          className={`favorite-toggle-btn ${favorited ? 'is-fav' : ''}`}
          title={favorited ? 'Remove from Favorites' : 'Add to Favorites'}
        >
          {favorited ? '★' : '☆'}
        </button>
      </div>

      <div className="book-info">
        <h4 className="book-title" title={book.title}>
          {book.title}
        </h4>
        <p className="book-author">By {book.author}</p>
        <div className="book-meta">
          <span className="publish-year">First Published: {book.firstPublishYear}</span>
        </div>
        <button
          className="view-details-btn"
          onClick={(e) => {
            e.stopPropagation();
            if (onViewDetails) onViewDetails(book);
          }}
        >
          View Details &rarr;
        </button>
      </div>
    </div>
  );
}

export default BookCard;
