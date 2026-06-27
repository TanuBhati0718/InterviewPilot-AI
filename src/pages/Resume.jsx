import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { analyzeResumeWithAI } from "../services/gemini";

function Resume() {
  const navigate = useNavigate();

  const [resumeText, setResumeText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function analyzeResume() {
    if (resumeText.trim().length < 50) {
      alert("Please paste more resume content.");
      return;
    }

    setLoading(true);
    const aiResult = await analyzeResumeWithAI(resumeText);
    setResult(aiResult);

    const oldProgress = JSON.parse(localStorage.getItem("progress")) || {
      totalInterviews: 0,
      xp: 0,
      bestScore: 0,
      lastScore: 0,
    };

    localStorage.setItem(
      "progress",
      JSON.stringify({
        ...oldProgress,
        xp: oldProgress.xp + 20,
      })
    );

    setLoading(false);
  }

  function copySummary() {
    navigator.clipboard.writeText(result.improvedSummary);
    alert("Improved summary copied!");
  }

  return (
    <div className="dashboard">
      <button className="back-btn" onClick={() => navigate("/dashboard")}>
        ← Back
      </button>

      <h1>📄 AI Resume Analyzer</h1>

      <p className="dashboard-subtitle">
        Paste your resume and get ATS-style AI feedback.
      </p>

      <div className="interview-box">
        <textarea
          placeholder="Paste your resume content here..."
          value={resumeText}
          onChange={(e) => setResumeText(e.target.value)}
        ></textarea>

        <button className="auth-btn" onClick={analyzeResume} disabled={loading}>
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>
      </div>

      {result && (
        <div className="feedback-card">
          <div className="feedback-section better-box">
            <h2>ATS Score: {result.atsScore}/100</h2>
          </div>

          <div className="feedback-section correct-box">
            <h4>✅ Strengths</h4>
            <ul>
              {result.strengths?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="feedback-section mistake-box">
            <h4>⚠️ Missing Skills</h4>
            <ul>
              {result.missingSkills?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="feedback-section tip-box">
            <h4>🛠️ Improvements</h4>
            <ul>
              {result.improvements?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="feedback-section better-box">
            <h4>🚀 Project Suggestions</h4>
            <ul>
              {result.projectSuggestions?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="feedback-section tip-box">
            <h4>💡 Improved Resume Summary</h4>
            <p>{result.improvedSummary}</p>

            <button className="detail-btn" onClick={copySummary}>
              📋 Copy Improved Summary
            </button>
          </div>

          <div className="feedback-section better-box">
            <h4>🎯 Final Resume Tip</h4>
            <p>{result.finalTip}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Resume;