import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { questions } from "../data/questions";

function Interview() {
  const navigate = useNavigate();

  const interviewMode = localStorage.getItem("interviewMode");
  const selectedCompany = localStorage.getItem("selectedCompany");
  const generatedQuestions =
    JSON.parse(localStorage.getItem("generatedQuestions")) || [];

  const questionBank = JSON.parse(localStorage.getItem("questionBank")) || [];

  const activeQuestions =
    interviewMode === "company" && generatedQuestions.length > 0
      ? generatedQuestions
      : questionBank.length > 0
      ? questionBank
      : questions;

  const categories = [...new Set(activeQuestions.map((q) => q.category))];
  const difficulties = ["Easy", "Medium", "Hard"];

  const [category, setCategory] = useState(categories[0] || "");
  const [difficulty, setDifficulty] = useState("Easy");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isListening, setIsListening] = useState(false);

  const savedAnswers = JSON.parse(localStorage.getItem("answers")) || {};
  const [answers, setAnswers] = useState(savedAnswers);

  const filteredQuestions =
    interviewMode === "company"
      ? activeQuestions
      : activeQuestions.filter(
          (q) => q.category === category && q.difficulty === difficulty
        );

  const currentQuestion = filteredQuestions[currentIndex];

  function answerKey(question, index) {
    return `${interviewMode || "general"}-${index}-${question.category}-${question.difficulty}-${question.question}`;
  }

  function saveAnswer(value) {
    const updatedAnswers = {
      ...answers,
      [answerKey(currentQuestion, currentIndex)]: value,
    };

    setAnswers(updatedAnswers);
    localStorage.setItem("answers", JSON.stringify(updatedAnswers));
  }

  function handleAnswerChange(e) {
    saveAnswer(e.target.value);
  }

  function startVoiceAnswer() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice input is not supported in this browser. Please use Chrome.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.continuous = false;

    setIsListening(true);

    recognition.onresult = (event) => {
      const spokenText = event.results[0][0].transcript;
      const oldAnswer =
        answers[answerKey(currentQuestion, currentIndex)] || "";

      saveAnswer(oldAnswer ? `${oldAnswer} ${spokenText}` : spokenText);
      setIsListening(false);
    };

    recognition.onerror = (event) => {
      setIsListening(false);
      alert("Voice error: " + event.error);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  }

  function clearAnswer() {
    saveAnswer("");
  }

  function nextQuestion() {
    if (currentIndex < filteredQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  }

  function previousQuestion() {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  }

  function submitInterview() {
    navigate("/feedback");
  }

  return (
    <div className="dashboard">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <h1>
        {interviewMode === "company"
          ? `${selectedCompany} Interview Practice`
          : "AI Mock Interview"}
      </h1>

      <p className="dashboard-subtitle">
        Type your answer or use voice input.
      </p>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>📚 Questions</h3>
          <p>{filteredQuestions.length}</p>
        </div>

        <div className="stat-card">
          <h3>📌 Category</h3>
          <p>{category || "Mixed"}</p>
        </div>

        <div className="stat-card">
          <h3>⭐ Difficulty</h3>
          <p>{difficulty}</p>
        </div>

        <div className="stat-card">
          <h3>💾 Source</h3>
          <p>{questionBank.length > 0 ? "AI Bank" : "Default"}</p>
        </div>
      </div>

      <div className="interview-box">
        {interviewMode !== "company" && (
          <>
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setCurrentIndex(0);
              }}
            >
              {categories.map((cat) => (
                <option key={cat}>{cat}</option>
              ))}
            </select>

            <select
              value={difficulty}
              onChange={(e) => {
                setDifficulty(e.target.value);
                setCurrentIndex(0);
              }}
            >
              {difficulties.map((level) => (
                <option key={level}>{level}</option>
              ))}
            </select>
          </>
        )}

        {filteredQuestions.length === 0 ? (
          <p>No questions available. Generate questions first from Question Generator.</p>
        ) : (
          <>
            <h2>
              Question {currentIndex + 1} of {filteredQuestions.length}
            </h2>

            <p>
              <strong>{currentQuestion.question}</strong>
            </p>

            <textarea
              placeholder="Type your answer here..."
              value={answers[answerKey(currentQuestion, currentIndex)] || ""}
              onChange={handleAnswerChange}
            ></textarea>

            <div className="interview-actions">
              <button className="detail-btn" onClick={startVoiceAnswer}>
                {isListening ? "🎙 Listening..." : "🎤 Speak Answer"}
              </button>

              <button className="detail-btn" onClick={clearAnswer}>
                🧹 Clear Answer
              </button>
            </div>

            <div className="interview-actions">
              <button onClick={previousQuestion}>Previous</button>
              <button onClick={nextQuestion}>Next</button>
            </div>

            <button className="auth-btn" onClick={submitInterview}>
              Submit Interview
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Interview;