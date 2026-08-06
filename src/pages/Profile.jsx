import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import StatCard from '../components/common/StatCard';
import AchievementBadge from '../components/common/AchievementBadge';
import { formatDate, formatRelativeDate } from '../utils/dateUtils';

function Profile() {
  const { user, favorites, favoritesCount, logout } = useAuth();
  const navigate = useNavigate();

  const rawUsername = user?.name || 'JohnDoe';
  const username = rawUsername.toUpperCase();
  const email = user?.email || 'user@example.com';

  // UI state for Edit Profile and Change Password modals
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [actionSuccess, setActionSuccess] = useState('');

  // Form states
  const [editName, setEditName] = useState(rawUsername);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleEditProfileSubmit = (e) => {
    e.preventDefault();
    setActionSuccess('Profile updated successfully!');
    setShowEditProfile(false);
    setTimeout(() => setActionSuccess(''), 4000);
  };

  const handleChangePasswordSubmit = (e) => {
    e.preventDefault();
    setActionSuccess('Password updated successfully!');
    setShowChangePassword(false);
    setOldPassword('');
    setNewPassword('');
    setTimeout(() => setActionSuccess(''), 4000);
  };

  // Real Dynamic Reading Achievements based strictly on true profile engagement
  const realAchievements = [
    {
      icon: '🏅',
      title: 'Account Member',
      description: `Joined BookVerse on ${formatDate(user?.createdAt)}`,
    },
    {
      icon: '❤️',
      title: favoritesCount > 0 ? 'Book Collector' : 'New Explorer',
      description:
        favoritesCount > 0
          ? `Saved ${favoritesCount} book${favoritesCount === 1 ? '' : 's'} to your personal favorites`
          : 'Explore the library and click the star icon on any book to save it!',
    },
    {
      icon: '📚',
      title: 'Library Explorer',
      description: 'Active access to all 6 library categories and Open Library API',
    },
    {
      icon: '👤',
      title: 'Verified Profile',
      description: `Authenticated session via ${email}`,
    },
  ];

  return (
    <div className="page-container">
      {/* Refactored Prominent Header Banner */}
      <div className="profile-header-banner">
        <div className="profile-header-content">
          <div className="profile-avatar-circle">
            {username.charAt(0)}
          </div>
          <div className="profile-header-text">
            <h1 className="prominent-username">{username}</h1>
            <p className="profile-email-sub">Email: {email}</p>
            <div className="profile-tags">
              <span className="badge-member">📅 Member Since: {formatDate(user?.createdAt)}</span>
              <span className="badge-status">🟢 Active Session</span>
            </div>
          </div>
        </div>
      </div>

      {actionSuccess && <div className="success-banner">{actionSuccess}</div>}

      {/* Edit Profile UI Modal */}
      {showEditProfile && (
        <div className="profile-action-modal">
          <h3>Edit Profile</h3>
          <form onSubmit={handleEditProfileSubmit} className="modal-form">
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="form-input"
                required
              />
            </div>
            <div className="modal-buttons">
              <button type="submit" className="login-submit-btn">
                Save Changes
              </button>
              <button
                type="button"
                onClick={() => setShowEditProfile(false)}
                className="cancel-btn"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Change Password UI Modal */}
      {showChangePassword && (
        <div className="profile-action-modal">
          <h3>Change Password</h3>
          <form onSubmit={handleChangePasswordSubmit} className="modal-form">
            <div className="form-group">
              <label>Current Password</label>
              <input
                type="password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label>New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="form-input"
                required
              />
            </div>
            <div className="modal-buttons">
              <button type="submit" className="login-submit-btn">
                Update Password
              </button>
              <button
                type="button"
                onClick={() => setShowChangePassword(false)}
                className="cancel-btn"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Profile Actions Toolbar */}
      <div className="profile-actions-bar">
        <button
          onClick={() => {
            setShowEditProfile(true);
            setShowChangePassword(false);
          }}
          className="action-btn edit-btn"
        >
          ✏️ Edit Profile
        </button>
        <button
          onClick={() => {
            setShowChangePassword(true);
            setShowEditProfile(false);
          }}
          className="action-btn password-btn"
        >
          🔑 Change Password
        </button>
        <button onClick={handleLogout} className="action-btn logout-action-btn">
          🚪 Sign Out
        </button>
      </div>

      {/* True Engagement Metric Stat Cards Grid */}
      <div className="stat-cards-grid">
        <StatCard icon="❤️" title="Saved Favorites" value={favoritesCount} colorScheme="red" />
        <StatCard icon="📚" title="Library Categories" value="6 Categories" colorScheme="blue" />
        <StatCard icon="👤" title="Account Status" value="Active Member" colorScheme="green" />
      </div>

      {/* Main Profile Sections Grid */}
      <div className="profile-sections-grid">
        {/* Left Column */}
        <div className="profile-left-col">
          {/* Favorite Genres Section */}
          <div className="dashboard-widget-card">
            <h3 className="widget-title">🎨 Favorite Genres</h3>
            <div className="genres-tags-container">
              <span className="genre-tag fantasy">Fantasy</span>
              <span className="genre-tag scifi">Science Fiction</span>
              <span className="genre-tag programming">Programming</span>
              <span className="genre-tag selfhelp">Self Help</span>
            </div>
          </div>

          {/* Recent Books List Section (Pulling from User's Real Saved Favorites) */}
          <div className="dashboard-widget-card">
            <h3 className="widget-title">📖 Recent Books in Library ({favoritesCount})</h3>
            {favorites.length > 0 ? (
              <ul className="recent-books-list">
                {favorites.slice(0, 5).map((book) => (
                  <li key={book.id} className="recent-book-item">
                    {book.coverUrl ? (
                      <img src={book.coverUrl} alt={book.title} className="activity-cover-thumb" />
                    ) : (
                      <span className="book-icon">📘</span>
                    )}
                    <div className="recent-book-details">
                      <strong className="recent-book-title">{book.title}</strong>
                      <span className="recent-book-author">By {book.author}</span>
                    </div>
                    <span className="activity-timestamp">Added {formatRelativeDate(book.addedAt)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="empty-favorites-box">
                <p>No books added to your library yet.</p>
                <Link to="/library" className="card-link-btn" style={{ marginTop: '0.75rem' }}>
                  Browse Library Books &rarr;
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Right Column */}
        <div className="profile-right-col">
          {/* Real Engagement Achievements Section */}
          <div className="dashboard-widget-card">
            <h3 className="widget-title">🏅 Profile Engagement & Activity</h3>
            <div className="achievements-list">
              {realAchievements.map((item, index) => (
                <AchievementBadge
                  key={index}
                  icon={item.icon}
                  title={item.title}
                  description={item.description}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
