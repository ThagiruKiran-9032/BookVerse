function StatCard({ icon, title, value, colorScheme = 'blue' }) {
  return (
    <div className={`stat-card stat-scheme-${colorScheme}`}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-info">
        <span className="stat-title">{title}</span>
        <span className="stat-value">{value}</span>
      </div>
    </div>
  );
}

export default StatCard;
