import { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { fetchBookDetails } from '../../services/bookService';

function BookDetailsModal({ book, onClose }) {
  const { toggleFavorite, isFavorite } = useAuth();
  const favorited = isFavorite(book.id);

  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    async function loadDetails() {
      setLoading(true);
      const data = await fetchBookDetails(book.id);
      if (isMounted) {
        setDetails(data);
        setLoading(false);
      }
    }
    loadDetails();
    return () => {
      isMounted = false;
    };
  }, [book.id]);

  const hasValidCover = book.coverUrl && !imageError;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="book-details-modal" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <h2>Book Details</h2>
          <button className="modal-close-btn" onClick={onClose} title="Close">
            ✕
          </button>
        </div>

        {/* Modal Body Grid */}
        <div className="modal-body-grid">
          {/* Left Column */}
          <div className="modal-cover-column">
            {hasValidCover ? (
              <img
                src={book.coverUrl}
                alt={book.title}
                className="modal-cover-img"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="modal-cover-placeholder">
                <span className="placeholder-big-icon">📖</span>
                <span className="placeholder-cover-title">{book.title}</span>
                <span className="placeholder-cover-author">By {book.author}</span>
              </div>
            )}

            <button
              onClick={() => toggleFavorite(book)}
              className={`modal-fav-btn ${favorited ? 'is-fav' : ''}`}
            >
              {favorited ? '★ Saved to Favorites' : '☆ Add to Favorites'}
            </button>
          </div>

          {/* Right Column */}
          <div className="modal-info-column">
            <h1 className="modal-book-title">{book.title}</h1>
            <p className="modal-book-author">By {book.author}</p>

            <div className="modal-meta-row">
              <span className="meta-pill">
                📅 First Published: {book.firstPublishYear || details?.firstPublishDate || 'N/A'}
              </span>
              <span className="meta-pill">
                📚 Editions: {book.editionCount || '1'}
              </span>
            </div>

            {loading ? (
              <div className="modal-loading-box">
                <div className="spinner-mini"></div>
                <span>Fetching details from Open Library API...</span>
              </div>
            ) : (
              <>
                <div className="modal-description-box">
                  <h3>About this Book</h3>
                  <p className="modal-description-text">
                    {details?.description || 'No description available for this edition from Open Library.'}
                  </p>
                </div>

                {details?.subjects && details.subjects.length > 0 && (
                  <div className="modal-subjects-box">
                    <h3>Subjects</h3>
                    <div className="subject-tags-list">
                      {details.subjects.map((sub, idx) => (
                        <span key={idx} className="subject-tag-pill">
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Read Book Action Section */}
            <div className="modal-read-section">
              {details?.isReadable && details?.readUrl ? (
                <a
                  href={details.readUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="read-book-btn enabled"
                >
                  📖 Read Book on Open Library &rarr;
                </a>
              ) : (
                <div className="read-unavailable-box">
                  <button className="read-book-btn disabled" disabled>
                    📖 Read Book
                  </button>
                  <p className="read-unavailable-text">
                    Full online reading is unavailable for this book.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDetailsModal;
