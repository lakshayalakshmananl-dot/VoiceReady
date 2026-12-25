
function ScoreMeter({ label, score, color }) {
  const percentage = `${score}%`;

  return (
    <div className="score-meter">
      <div className="score-info">
        <span>{label}</span>
        <span className="score-value">{score}/100</span>
      </div>

      <div className="score-track">
        <div
          className="score-fill"
          style={{
            width: percentage,
            background: color
          }}
        />
      </div>
    </div>
  );
}

export default ScoreMeter;
