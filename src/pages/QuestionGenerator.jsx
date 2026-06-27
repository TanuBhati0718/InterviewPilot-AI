import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateBankQuestions } from "../services/gemini";

function QuestionGenerator() {
  const navigate = useNavigate();

  const [company, setCompany] = useState("Google");
  const [category, setCategory] = useState("DSA");
  const [difficulty, setDifficulty] = useState("Easy");
  const [count, setCount] = useState("50");
  const [generated, setGenerated] = useState([]);
  const [loading, setLoading] = useState(false);

  const questionBank = JSON.parse(localStorage.getItem("questionBank")) || [];

  async function generateQuestions() {
    try {
      setLoading(true);

      const newQuestions = await generateBankQuestions(
        company,
        category,
        difficulty,
        Number(count)
      );

      const taggedQuestions = newQuestions.map((q, index) => ({
        id: Date.now() + index,
        company: q.company || company,
        category: q.category || category,
        difficulty: q.difficulty || difficulty,
        topic: q.topic || category,
        question: q.question,
        idealAnswer: q.idealAnswer || q.answer || "Answer not available.",
        keywords: q.keywords || [],
      }));

      const oldBank = JSON.parse(localStorage.getItem("questionBank")) || [];
      const updatedBank = [...oldBank, ...taggedQuestions];

      localStorage.setItem("questionBank", JSON.stringify(updatedBank));
      setGenerated(taggedQuestions);

      alert(`${taggedQuestions.length} questions saved successfully!`);
    } catch (error) {
      alert(error.message || "Failed to generate questions.");
    } finally {
      setLoading(false);
    }
  }

  function clearBank() {
    localStorage.removeItem("questionBank");
    setGenerated([]);
    alert("Question bank cleared!");
  }

  return (
    <div className="dashboard">
      <button className="back-btn" onClick={() => navigate("/dashboard")}>
        ← Back
      </button>

      <h1>⚡ AI Question Bank Generator</h1>

      <p className="dashboard-subtitle">
        Generate 50–100 interview questions and save them for DSA, HR and Camera Interview.
      </p>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>📚 Saved Questions</h3>
          <p>{questionBank.length}</p>
        </div>

        <div className="stat-card">
          <h3>🏢 Company</h3>
          <p>{company}</p>
        </div>

        <div className="stat-card">
          <h3>📌 Category</h3>
          <p>{category}</p>
        </div>

        <div className="stat-card">
          <h3>⭐ Difficulty</h3>
          <p>{difficulty}</p>
        </div>
      </div>

      <div className="interview-box">
        <select value={company} onChange={(e) => setCompany(e.target.value)}>
          <option>Google</option>
          <option>Microsoft</option>
          <option>Amazon</option>
          <option>Adobe</option>
          <option>Oracle</option>
          <option>TCS</option>
          <option>Infosys</option>
          <option>Accenture</option>
        </select>

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>DSA</option>
          <option>OOP</option>
          <option>DBMS</option>
          <option>OS</option>
          <option>CN</option>
          <option>React</option>
          <option>HR</option>
          <option>Python</option>
          <option>JavaScript</option>
          <option>C++</option>
        </select>

        <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>

        <select value={count} onChange={(e) => setCount(e.target.value)}>
          <option value="25">25 Questions</option>
          <option value="50">50 Questions</option>
          <option value="100">100 Questions</option>
        </select>

        <button className="auth-btn" onClick={generateQuestions} disabled={loading}>
          {loading ? "Generating..." : "Generate & Save"}
        </button>

        <button className="reset-btn" onClick={clearBank}>
          🗑 Clear Question Bank
        </button>
      </div>

      <div className="feedback-card">
        <h2>Generated Now: {generated.length}</h2>

        {generated.length === 0 ? (
          <p>No questions generated yet.</p>
        ) : (
          generated.map((item, index) => (
            <div className="answer-review" key={item.id}>
              <h3>Question {index + 1}</h3>
              <p><strong>Company:</strong> {item.company}</p>
              <p><strong>Category:</strong> {item.category}</p>
              <p><strong>Difficulty:</strong> {item.difficulty}</p>
              <p><strong>Question:</strong> {item.question}</p>
              <p><strong>Answer:</strong> {item.idealAnswer}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default QuestionGenerator;