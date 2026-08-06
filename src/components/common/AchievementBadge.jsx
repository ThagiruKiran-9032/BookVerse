function AchievementBadge({ icon, title, description }) {
  return (
    <div className="achievement-badge">
      <div className="achievement-icon">{icon}</div>
      <div className="achievement-info">
        <h4 className="achievement-title">{title}</h4>
        <p className="achievement-desc">{description}</p>
      </div>
    </div>
  );
}

export default AchievementBadge;
