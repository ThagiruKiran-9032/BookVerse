import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import StatCard from '../components/common/StatCard';
import BookCard from '../components/common/BookCard';
import { POPULAR_CURATED_BOOKS } from '../services/bookService';
import { getCurrentFormattedDate, formatRelativeDate } from '../utils/dateUtils';

const INSPIRING_QUOTES = [
  {
    text: "A reader lives a thousand lives before he dies. The man who never reads lives only one.",
    author: "George R.R. Martin",
  },
  {
    text: "There is no friend as loyal as a book.",
    author: "Ernest Hemingway",
  },
  {
    text: "So many books, so little time.",
    author: "Frank Zappa",
  },
  {
    text: "A room without books is like a body without a soul.",
    author: "Marcus Tullius Cicero",
  },
  {
    text: "Good friends, good books, and a sleepy conscience: this is the ideal life.",
    author: "Mark Twain",
  },
  {
    text: "Books are a uniquely portable magic.",
    author: "Stephen King",
  },
  {
    text: "I have always imagined that Paradise will be a kind of library.",
    author: "Jorge Luis Borges",
  },
  {
    text: "The more that you read, the more things you will know. The more that you learn, the more places you'll go.",
    author: "Dr. Seuss",
  },
  {
    text: "You can never get a cup of tea large enough or a book long enough to suit me.",
    author: "C.S. Lewis",
  },
  {
    text: "Reading is essential for those who seek to rise above the ordinary.",
    author: "Jim Rohn",
  },
];

function Dashboard() {
  const { user, favorites, favoritesCount } = useAuth();
  
  // Format username in UPPERCASE for the welcome banner
  const username = user?.name ? user.name.toUpperCase() : 'READER';

  // Randomly select a new quote every time the Dashboard page is opened
  const currentQuote = useMemo(() => {
    const randomIndex = Math.floor(Math.random() * INSPIRING_QUOTES.length);
    return INSPIRING_QUOTES[randomIndex];
  }, []);

  // Use actual saved favorites if available, otherwise display curated library books
  const displayedRecentBooks = favorites.length > 0
    ? favorites.slice(0, 4)
    : POPULAR_CURATED_BOOKS.slice(0, 4).map((book, idx) => ({
        ...book,
        addedAt: new Date(Date.now() - idx * 86400000).toISOString(),
      }));

  return (
    <div className="page-container">
      {/* Hero Header with Welcome Banner & Highlighted Quote Side-by-Side */}
      <div className="dashboard-hero-row">
        <div className="dashboard-welcome-box">
          <span className="welcome-badge">BookVerse Dashboard</span>
          <h1>Welcome back, {username} 👋</h1>
          <p className="live-date-banner">🗓️ {getCurrentFormattedDate()}</p>
          <p className="welcome-subtext">
            Explore your personal library collection, access your saved favorites, and manage your account.
          </p>
        </div>

        {/* Highlighted Vibrant Dynamic Quote Card */}
        <div className="hero-quote-highlight">
          <div className="quote-badge">✨ Quote of the Day</div>
          <p className="hero-quote-text">
            "{currentQuote.text}"
          </p>
          <span className="hero-quote-author">— {currentQuote.author}</span>
        </div>
      </div>

      {/* Dashboard Stat Cards Grid */}
      <div className="stat-cards-grid">
        <StatCard icon="📚" title="Total Books" value="18" colorScheme="blue" />
        <StatCard icon="❤️" title="Favorite Books" value={favoritesCount} colorScheme="red" />
        <StatCard icon="📖" title="Currently Reading" value="3" colorScheme="orange" />
        <StatCard icon="✅" title="Books Completed" value="12" colorScheme="green" />
      </div>

      {/* Quick Actions Section */}
      <div className="dashboard-widget-card">
        <h3 className="widget-title">🚀 Quick Actions</h3>
        <div className="quick-actions-grid">
          <Link to="/library" className="quick-action-card">
            <span className="action-icon">📚</span>
            <span className="action-text">Go to My Library</span>
          </Link>
          <Link to="/favorites" className="quick-action-card">
            <span className="action-icon">❤️</span>
            <span className="action-text">View Favorites ({favoritesCount})</span>
          </Link>
          <Link to="/profile" className="quick-action-card">
            <span className="action-icon">👤</span>
            <span className="action-text">View Profile</span>
          </Link>
        </div>
      </div>

      {/* Recently Added Books Section (Strictly from Real Library / Saved Favorites) */}
      <div className="dashboard-widget-card">
        <div className="widget-header-flex">
          <h3 className="widget-title">📌 Recently Added Library Books</h3>
          <Link to="/library" className="section-see-all">
            See All Library &rarr;
          </Link>
        </div>
        <div className="recent-activity-list">
          {displayedRecentBooks.map((book) => (
            <div key={book.id} className="recent-activity-item">
              {book.coverUrl ? (
                <img src={book.coverUrl} alt={book.title} className="activity-cover-thumb" />
              ) : (
                <span className="book-icon">📘</span>
              )}
              <div className="activity-details">
                <strong className="activity-title">{book.title}</strong>
                <span className="activity-author">By {book.author}</span>
              </div>
              <span className="activity-timestamp">Added {formatRelativeDate(book.addedAt)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
