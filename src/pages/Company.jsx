import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateInterviewQuestions } from "../services/gemini";
import "./Company.css";

function Company() {
  const navigate = useNavigate();

  const [company, setCompany] = useState("Google");
  const [category, setCategory] = useState("DSA");
  const [difficulty, setDifficulty] = useState("Easy");
  const [count, setCount] = useState("20");
  const [loading, setLoading] = useState(false);

  async function startCompanyInterview() {
    setLoading(true);

    const selectedQuestions = await generateInterviewQuestions(
      company,
      category,
      difficulty,
      Number(count)
    );

    localStorage.setItem("interviewMode", "company");
    localStorage.setItem("selectedCompany", company);
    localStorage.setItem("generatedQuestions", JSON.stringify(selectedQuestions));
    localStorage.removeItem("answers");

    setLoading(false);
    navigate("/interview");
  }

  return (
    <div className="company-page">
      <button className="back-btn" onClick={() => navigate("/dashboard")}>
        ← Back
      </button>

      <h1>Company Interview</h1>

      <p className="company-subtitle">
        Choose company, subject, level and question count.
      </p>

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
          <option value="5">5 Questions</option>
          <option value="10">10 Questions</option>
          <option value="20">20 Questions</option>
          <option value="50">50 Questions</option>
        </select>

        <button className="auth-btn" onClick={startCompanyInterview}>
          {loading ? "Preparing..." : "Start Company Interview"}
        </button>
      </div>
    </div>
  );
}

export default Company;