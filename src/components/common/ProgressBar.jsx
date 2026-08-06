function ProgressBar({ percentage, label, subtext }) {
  const clamped = Math.min(100, Math.max(0, percentage));

  return (
    <div className="progress-bar-component">
      <div className="progress-label-row">
        <span className="progress-label">{label}</span>
        <span className="progress-percentage">{clamped}%</span>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${clamped}%` }}
        />
      </div>

      {subtext && <span className="progress-subtext">{subtext}</span>}
    </div>
  );
}

export default ProgressBar;
