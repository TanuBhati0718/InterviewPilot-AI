import { useNavigate } from "react-router-dom";

function CameraResult() {
  const navigate = useNavigate();

  const result = JSON.parse(localStorage.getItem("cameraResult")) || {
    score: 0,
    technical: 0,
    communication: 0,
    confidence: 0,
    eyeContact: 0,
    interviewReadiness: 0,
    answeredCount: 0,
    totalQuestions: 0,
    recommendation: "No camera interview completed yet",
  };

  function getStars(score) {
    if (score >= 90) return "⭐⭐⭐⭐⭐";
    if (score >= 80) return "⭐⭐⭐⭐☆";
    if (score >= 70) return "⭐⭐⭐☆☆";
    return "⭐⭐☆☆☆";
  }

  return (
    <div className="dashboard">
      <button className="back-btn" onClick={() => navigate("/dashboard")}>
        ← Back
      </button>

      <h1>🎉 Camera Interview Report</h1>

      <p className="dashboard-subtitle">
        Your camera mock interview performance summary.
      </p>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>✅ Answered</h3>
          <p>{result.answeredCount}</p>
        </div>

        <div className="stat-card">
          <h3>📚 Total</h3>
          <p>{result.totalQuestions}</p>
        </div>

        <div className="stat-card">
          <h3>🏆 Score</h3>
          <p>{result.score}</p>
        </div>

        <div className="stat-card">
          <h3>⭐ Rating</h3>
          <p>{getStars(result.score)}</p>
        </div>
      </div>

      <div className="feedback-card">
        <h2>📊 Performance Breakdown</h2>

        <p>Technical Knowledge: {result.technical}%</p>
        <progress value={result.technical} max="100"></progress>

        <p>Communication: {result.communication}%</p>
        <progress value={result.communication} max="100"></progress>

        <p>Confidence: {result.confidence}%</p>
        <progress value={result.confidence} max="100"></progress>

        <p>Eye Contact: {result.eyeContact}%</p>
        <progress value={result.eyeContact} max="100"></progress>

        <p>Interview Readiness: {result.interviewReadiness}%</p>
        <progress value={result.interviewReadiness} max="100"></progress>
      </div>

      <div className="feedback-card">
        <h2>🏢 Hiring Recommendation</h2>
        <h3>{result.recommendation}</h3>

        <div className="interview-actions">
          <button className="auth-btn" onClick={() => navigate("/camera-interview")}>
            🔁 Practice Again
          </button>

          <button className="detail-btn" onClick={() => navigate("/progress")}>
            📊 View Progress
          </button>

          <button className="reset-btn" onClick={() => navigate("/dashboard")}>
            🏠 Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

export default CameraResult;