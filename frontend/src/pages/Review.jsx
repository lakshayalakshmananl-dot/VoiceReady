
import ScoreMeter from "../components/ScoreMeter";
import AnswerTape from "../components/AnswerTape";
import GlassCard from "../components/GlassCard";

function Review() {
  const scores = [
    { label: "Content", score: 91, color: "#A995FF" },
    { label: "Structure", score: 93, color: "#80A9FF" },
    { label: "Delivery", score: 93, color: "#79E8D0" }
  ];

  const markers = [
    "Filler words",
    "Long pauses",
    "Speech pace"
  ];

  return (
    <main className="review-page">
      <nav className="top-nav">
        <div className="brand">
          <span className="brand-symbol">V</span>
          VoiceReady
        </div>
        <button className="home-button">Home ↗</button>
      </nav>

      <header className="review-header">
        <p className="eyebrow">YOUR SESSION / 001</p>
        <h1>Your voice, <span>refined.</span></h1>
        <p className="subtitle">
          Every answer is a step closer to your best self.
        </p>
      </header>

      <GlassCard className="main-feedback">
        <div className="feedback-top">
          <div>
            <p className="eyebrow">OVERALL PERFORMANCE</p>
            <h2>Excellent progress.</h2>
            <p className="feedback-text">
              You communicated your ideas with clarity and confidence.
              A little more structure will make your answers even stronger.
            </p>
          </div>

          <div className="score-circle">
            <span className="score-number">92</span>
            <span className="score-out-of">/100</span>
          </div>
        </div>

        <div className="score-divider" />

        <div className="score-list">
          {scores.map((item) => (
            <ScoreMeter
              key={item.label}
              label={item.label}
              score={item.score}
              color={item.color}
            />
          ))}
        </div>
      </GlassCard>

      <section className="review-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">VOICE ANALYSIS</p>
            <h2>Listen between the lines.</h2>
          </div>
          <span className="duration-tag">01:58 MIN</span>
        </div>

        <GlassCard>
          <AnswerTape markers={markers} />
        </GlassCard>
      </section>

      <div className="review-footer">
        <p>YOUR NEXT ANSWER STARTS HERE.</p>
        <button className="retake-button">
          Retake interview <span>↗</span>
        </button>
      </div>
    </main>
  );
}

export default Review;
