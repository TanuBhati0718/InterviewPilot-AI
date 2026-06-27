import { useNavigate } from "react-router-dom";

function Progress() {
  const navigate = useNavigate();

  const progress = JSON.parse(localStorage.getItem("progress")) || {
    totalInterviews: 0,
    xp: 0,
    bestScore: 0,
    lastScore: 0,
  };

  const completedDSA =
    JSON.parse(localStorage.getItem("completedDSA")) || [];

  const cameraResult = JSON.parse(localStorage.getItem("cameraResult")) || null;

  function getLevel(xp) {
    if (xp >= 500) return "🏆 Expert";
    if (xp >= 300) return "🚀 Advanced";
    if (xp >= 150) return "💪 Intermediate";
    return "🌱 Beginner";
  }

  function getNextLevelXP(xp) {
    if (xp < 150) return 150;
    if (xp < 300) return 300;
    if (xp < 500) return 500;
    return 500;
  }

  const nextXP = getNextLevelXP(progress.xp);
  const xpPercent = Math.min((progress.xp / nextXP) * 100, 100);

  return (
    <div className="dashboard">
      <button className="back-btn" onClick={() => navigate("/dashboard")}>
        ← Back
      </button>

      <h1>📊 Progress Tracker</h1>

      <p className="dashboard-subtitle">
        Track your XP, interview scores, DSA progress, and readiness level.
      </p>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>🎯 Interviews</h3>
          <p>{progress.totalInterviews}</p>
        </div>

        <div className="stat-card">
          <h3>⭐ XP</h3>
          <p>{progress.xp}</p>
        </div>

        <div className="stat-card">
          <h3>🏆 Best Score</h3>
          <p>{progress.bestScore}</p>
        </div>

        <div className="stat-card">
          <h3>💻 DSA Done</h3>
          <p>{completedDSA.length}</p>
        </div>
      </div>

      <div className="feedback-card">
        <h2>🚀 Interview Level</h2>
        <h1>{getLevel(progress.xp)}</h1>

        <progress value={xpPercent} max="100"></progress>

        <p>
          {progress.xp} / {nextXP} XP completed
        </p>
      </div>

      {cameraResult && (
        <div className="feedback-card">
          <h2>🎥 Latest Camera Interview</h2>

          <p>Score: {cameraResult.score}/100</p>
          <p>
            Questions Answered: {cameraResult.answeredCount}/
            {cameraResult.totalQuestions}
          </p>
          <p>Recommendation: {cameraResult.recommendation}</p>
        </div>
      )}

      <div className="feedback-card">
        <h2>🏅 Achievements</h2>

        <ul>
          {progress.totalInterviews >= 1 && <li>✅ First Interview Completed</li>}
          {progress.bestScore >= 80 && <li>🏆 Scored Above 80%</li>}
          {progress.bestScore >= 90 && <li>🥇 Interview Master</li>}
          {progress.xp >= 100 && <li>⭐ Earned 100+ XP</li>}
          {completedDSA.length >= 5 && <li>💻 Completed 5+ DSA Problems</li>}
          {cameraResult && <li>🎥 Completed Camera Mock Interview</li>}
        </ul>
      </div>

      <div className="feedback-card">
        <h2>💡 AI Suggestion</h2>

        <p>
          Keep practicing daily. Focus on DSA, HR answers, and camera confidence.
          Try completing at least one company interview and five DSA questions
          every day.
        </p>
      </div>
    </div>
  );
}

export default Progress;