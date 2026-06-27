import { useState } from "react";
import { useNavigate } from "react-router-dom";

function HR() {
  const navigate = useNavigate();

  const savedBank = JSON.parse(localStorage.getItem("questionBank")) || [];
  const hrBank = savedBank.filter((item) => item.category === "HR");

  const fallbackQuestions = [
    "Tell me about yourself.",
    "Why should we hire you?",
    "What are your strengths?",
    "What is your biggest weakness?",
    "Why do you want this internship?",
    "Tell me about your project.",
    "How do you handle pressure?",
    "Where do you see yourself in five years?",
    "Describe a challenge you faced.",
    "How do you handle feedback?",
  ].map((q, index) => ({
    id: index + 1,
    company: "General",
    category: "HR",
    difficulty: index < 4 ? "Easy" : index < 8 ? "Medium" : "Hard",
    question: q,
    idealAnswer:
      "Answer honestly with a clear structure: short introduction, relevant example, and confident closing.",
  }));

  const allQuestions = hrBank.length > 0 ? hrBank : fallbackQuestions;

  const [current, setCurrent] = useState(0);
  const [answer, setAnswer] = useState("");

  const currentQuestion = allQuestions[current];

  function nextQuestion() {
    setAnswer("");
    setCurrent((current + 1) % allQuestions.length);
  }

  function randomQuestion() {
    setAnswer("");
    setCurrent(Math.floor(Math.random() * allQuestions.length));
  }

  function speakQuestion() {
    const speech = new SpeechSynthesisUtterance(currentQuestion.question);
    speech.lang = "en-IN";
    window.speechSynthesis.speak(speech);
  }

  function markComplete() {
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
        xp: progress.xp + 5,
      })
    );

    alert("HR question completed! +5 XP");
  }

  return (
    <div className="dashboard">
      <button className="back-btn" onClick={() => navigate("/dashboard")}>
        ← Back
      </button>

      <h1>🎤 HR Interview Practice</h1>

      <p className="dashboard-subtitle">
        Practice HR questions from AI Question Bank.
      </p>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>📚 HR Questions</h3>
          <p>{allQuestions.length}</p>
        </div>

        <div className="stat-card">
          <h3>⭐ Source</h3>
          <p>{hrBank.length > 0 ? "AI Bank" : "Default"}</p>
        </div>

        <div className="stat-card">
          <h3>🏢 Company</h3>
          <p>{currentQuestion.company || "General"}</p>
        </div>

        <div className="stat-card">
          <h3>🎯 Difficulty</h3>
          <p>{currentQuestion.difficulty || "Mixed"}</p>
        </div>
      </div>

      <div className="feedback-card">
        <h2>
          Question {current + 1} of {allQuestions.length}
        </h2>

        <h3>{currentQuestion.question}</h3>

        <textarea
          placeholder="Type your HR answer here..."
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />

        <div className="feedback-section better-box">
          <h4>💡 Answer Tip</h4>
          <p>
            {currentQuestion.idealAnswer ||
              "Use STAR method: Situation, Task, Action, Result."}
          </p>
        </div>

        <div className="interview-actions">
          <button className="detail-btn" onClick={speakQuestion}>
            🔊 Speak Question
          </button>

          <button className="detail-btn" onClick={randomQuestion}>
            🎲 Random
          </button>

          <button className="detail-btn" onClick={nextQuestion}>
            Next →
          </button>

          <button className="auth-btn" onClick={markComplete}>
            ✅ Mark Complete
          </button>
        </div>
      </div>
    </div>
  );
}

export default HR;