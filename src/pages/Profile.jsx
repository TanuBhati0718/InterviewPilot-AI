import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user")) || {};
  const progress = JSON.parse(localStorage.getItem("progress")) || {
    totalInterviews: 0,
    xp: 0,
    bestScore: 0,
    lastScore: 0,
  };

  return (
    <div className="dashboard">
      <button className="back-btn" onClick={() => navigate("/dashboard")}>
        ← Back
      </button>

      <h1>👤 My Profile</h1>

      <div className="feedback-card">
        <h2>{user.name || "Guest User"}</h2>

        <p>
          <strong>Email:</strong> {user.email || "Not Available"}
        </p>

        <p>
          <strong>Total Interviews:</strong> {progress.totalInterviews}
        </p>

        <p>
          <strong>XP:</strong> {progress.xp}
        </p>

        <p>
          <strong>Best Score:</strong> {progress.bestScore}
        </p>

        <div className="feedback-section tip-box">
          <h4>Skills Practiced</h4>
          <p>DSA, HR, Resume Analysis, Camera Interview, AI Mock Interview</p>
        </div>

        <button
          className="auth-btn"
          onClick={() => {
            localStorage.removeItem("loggedIn");
            alert("Logged out successfully!");
            navigate("/login");
          }}
        >
          🚪 Logout
        </button>
      </div>
    </div>
  );
}

export default Profile;