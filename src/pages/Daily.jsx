import { useNavigate } from "react-router-dom";

function Daily() {
  const navigate = useNavigate();

  const dailyQuestions = [
    {
      question: "What is OOP?",
      category: "OOP",
      difficulty: "Easy",
    },
    {
      question: "Explain Binary Search.",
      category: "DSA",
      difficulty: "Easy",
    },
    {
      question: "Difference between Process and Thread.",
      category: "OS",
      difficulty: "Medium",
    },
    {
      question: "Explain Normalization.",
      category: "DBMS",
      difficulty: "Medium",
    },
    {
      question: "Tell me about yourself.",
      category: "HR",
      difficulty: "Easy",
    },
    {
      question: "Difference between TCP and UDP.",
      category: "CN",
      difficulty: "Medium",
    },
    {
      question: "Explain React Virtual DOM.",
      category: "React",
      difficulty: "Medium",
    },
  ];

  const today = new Date().getDate();

  const challenge = dailyQuestions[today % dailyQuestions.length];

  function completeChallenge() {
    const progress = JSON.parse(localStorage.getItem("progress")) || {
      totalInterviews: 0,
      xp: 0,
      bestScore: 0,
      lastScore: 0,
    };

    localStorage.setItem(
      "progress",
      JSON.stringify({
        ...progress,
        xp: progress.xp + 10,
      })
    );

    alert("🎉 Daily Challenge Completed! +10 XP");
  }

  return (
    <div className="dashboard">
      <button className="back-btn" onClick={() => navigate("/dashboard")}>
        ← Back
      </button>

      <h1>🔥 Daily Challenge</h1>

      <p className="dashboard-subtitle">
        Complete today's challenge and earn XP.
      </p>

      <div className="feedback-card">
        <h2>Today's Question</h2>

        <h3>{challenge.question}</h3>

        <p>
          <strong>Category:</strong> {challenge.category}
        </p>

        <p>
          <strong>Difficulty:</strong> {challenge.difficulty}
        </p>

        <button className="auth-btn" onClick={completeChallenge}>
          ✅ Complete Challenge (+10 XP)
        </button>
      </div>

      <div className="feedback-card">
        <h2>💡 Tip of the Day</h2>

        <p>
          Speak your answer aloud before checking the solution. This improves
          interview confidence much faster than silent reading.
        </p>
      </div>
    </div>
  );
}

export default Daily;