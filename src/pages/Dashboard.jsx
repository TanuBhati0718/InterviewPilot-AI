import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user")) || {};
  const progress = JSON.parse(localStorage.getItem("progress")) || {
    totalInterviews: 0,
    xp: 0,
    bestScore: 0,
    lastScore: 0,
  };

  const questionBank = JSON.parse(localStorage.getItem("questionBank")) || [];
  const completedDSA = JSON.parse(localStorage.getItem("completedDSA")) || [];
  const cameraResult = JSON.parse(localStorage.getItem("cameraResult")) || null;

  function resetInterviewData() {
    localStorage.removeItem("answers");
    localStorage.removeItem("generatedQuestions");
    localStorage.removeItem("cameraResult");
    localStorage.removeItem("cameraAnswers");
    localStorage.removeItem("cameraQuestions");
    localStorage.removeItem("completedDSA");
    alert("Practice data cleared!");
    window.location.reload();
  }

  return (
    <div className="dashboard">
      <h1>👋 Welcome, {user.name || "Tanu"}!</h1>

      <p className="dashboard-subtitle">
        Your AI-powered interview preparation dashboard.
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
          <h3>📚 Questions</h3>
          <p>{questionBank.length}</p>
        </div>

        <div className="stat-card">
          <h3>💻 DSA Done</h3>
          <p>{completedDSA.length}</p>
        </div>
      </div>

      {cameraResult && (
        <div className="feedback-card">
          <h2>🎥 Latest Camera Interview</h2>
          <p>
            Score: {cameraResult.score}/100 • Answered{" "}
            {cameraResult.answeredCount}/{cameraResult.totalQuestions}
          </p>
        </div>
      )}

      <div className="dashboard-cards">
        <div className="dashboard-card" onClick={() => navigate("/interview")}>
          <h2>🤖 AI Mock Interview</h2>
          <p>Practice and get AI feedback.</p>
        </div>

        <div className="dashboard-card" onClick={() => navigate("/company")}>
          <h2>🏢 Company Interview</h2>
          <p>Google, Amazon, Microsoft and more.</p>
        </div>

        <div className="dashboard-card" onClick={() => navigate("/camera-interview")}>
          <h2>🎥 Camera Mock Interview</h2>
          <p>Practice with camera, voice and scoring.</p>
        </div>

        <div className="dashboard-card" onClick={() => navigate("/generator")}>
          <h2>⚡ Question Generator</h2>
          <p>Build your AI question bank.</p>
        </div>

        <div className="dashboard-card" onClick={() => navigate("/dsa")}>
          <h2>💻 DSA Practice</h2>
          <p>Practice coding and AI-generated DSA questions.</p>
        </div>

        <div className="dashboard-card" onClick={() => navigate("/hr")}>
          <h2>🎤 HR Interview</h2>
          <p>Practice HR answers with question bank.</p>
        </div>

        <div className="dashboard-card" onClick={() => navigate("/resume")}>
          <h2>📄 Resume Analyzer</h2>
          <p>Get ATS-style resume feedback.</p>
        </div>

        <div className="dashboard-card" onClick={() => navigate("/daily")}>
          <h2>🔥 Daily Challenge</h2>
          <p>Complete daily task and earn XP.</p>
        </div>

        <div className="dashboard-card" onClick={() => navigate("/progress")}>
          <h2>📊 Progress</h2>
          <p>Track scores, XP and achievements.</p>
        </div>

        <div className="dashboard-card" onClick={() => navigate("/profile")}>
          <h2>👤 Profile</h2>
          <p>View your account and practice stats.</p>
        </div>
      </div>

      <button className="reset-btn" onClick={resetInterviewData}>
        🗑 Reset Practice Data
      </button>
    </div>
  );
}

export default Dashboard;