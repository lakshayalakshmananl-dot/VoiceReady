
function AnswerTape({ markers = [] }) {
  return (
    <div className="answer-tape">
      <div className="tape-header">
        <span>ANSWER TAPE</span>
        <span className="tape-duration">00:42</span>
      </div>

      <div className="waveform">
        {Array.from({ length: 65 }).map((_, index) => {
          const height =
            12 + Math.abs(Math.sin(index * 0.8) * 65);

          return (
            <div
              key={index}
              className="wave-bar"
              style={{ height: `${height}%` }}
            />
          );
        })}
      </div>

      <div className="tape-markers">
        {markers.map((marker, index) => (
          <span key={index} className="tape-marker">
            {marker}
          </span>
        ))}
      </div>
    </div>
  );
}

export default AnswerTape;
