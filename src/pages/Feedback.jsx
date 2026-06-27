import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { questions } from "../data/questions";
import { evaluateInterviewAnswer } from "../services/gemini";

function Feedback() {
  const navigate = useNavigate();

  const answers = JSON.parse(localStorage.getItem("answers")) || {};
  const generatedQuestions =
    JSON.parse(localStorage.getItem("generatedQuestions")) || [];
  const interviewMode = localStorage.getItem("interviewMode");

  const [openIndex, setOpenIndex] = useState(null);
  const [aiFeedback, setAiFeedback] = useState({});
  const [loadingIndex, setLoadingIndex] = useState(null);

  const activeQuestions =
    interviewMode === "company" && generatedQuestions.length > 0
      ? generatedQuestions
      : questions;

  function answerKey(question, index) {
    return `${interviewMode || "general"}-${index}-${question.category}-${question.difficulty}-${question.question}`;
  }

  const submittedAnswers = activeQuestions
    .map((q, index) => ({
      ...q,
      userAnswer: answers[answerKey(q, index)] || "",
      questionNumber: index + 1,
    }))
    .filter((item) => item.userAnswer.trim() !== "");

  async function getAiFeedback(item, index) {
    setLoadingIndex(index);

    const feedback = await evaluateInterviewAnswer(
      item.question,
      item.idealAnswer,
      item.userAnswer
    );
    saveProgress(feedback);

    setAiFeedback({
      ...aiFeedback,
      [index]: feedback,
    });

    setOpenIndex(index);
    setLoadingIndex(null);
  }

  function getVerdict(score) {
    if (score >= 85) return "🟢 Interview Ready";
    if (score >= 70) return "🟡 Good, Needs Polish";
    return "🔴 Needs Practice";
  }

  function copyBetterAnswer(answer) {
    navigator.clipboard.writeText(answer);
    alert("Better answer copied!");
  }

  function practiceAgain() {
    navigate("/interview");
  }
  function saveProgress(feedback) {
  const oldProgress = JSON.parse(localStorage.getItem("progress")) || {
    totalInterviews: 0,
    xp: 0,
    bestScore: 0,
  };

  const updatedProgress = {
    totalInterviews: oldProgress.totalInterviews + 1,
    xp: oldProgress.xp + 10,
    bestScore: Math.max(oldProgress.bestScore, feedback.score),
    lastScore: feedback.score,
  };

  localStorage.setItem("progress", JSON.stringify(updatedProgress));
}
  function improveMyAnswer(feedback) {
  const improved = feedback.betterAnswer;
  navigator.clipboard.writeText(improved);
  alert("Improved answer copied! Paste it in interview and practice again.");
}
return (
    <div className="dashboard">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <h1>🧠 AI Interview Feedback</h1>

      <p className="dashboard-subtitle">
        Review your answers like a real interview report.
      </p>

      <div className="feedback-card">
        {submittedAnswers.length === 0 ? (
          <p>No answers submitted yet. Go back and answer at least one question.</p>
        ) : (
          submittedAnswers.map((item, index) => {
            const feedback = aiFeedback[index];

            return (
              <div className="answer-review" key={index}>
                <div className="feedback-top">
                  <h3>
                    Question {item.questionNumber} • {item.category} •{" "}
                    {item.difficulty}
                  </h3>

                  <span className="score">
                    {feedback ? `${feedback.score}/100` : "AI"}
                  </span>
                </div>

                <p>
                  <strong>Question:</strong> {item.question}
                </p>

                <div className="interview-actions">
                  <button
                    className="detail-btn"
                    onClick={() =>
                      setOpenIndex(openIndex === index ? null : index)
                    }
                  >
                    {openIndex === index ? "Hide Report" : "View Report"}
                  </button>

                  <button
                    className="detail-btn"
                    onClick={() => getAiFeedback(item, index)}
                    disabled={loadingIndex === index}
                  >
                    {loadingIndex === index
                      ? "Analyzing..."
                      : "Generate AI Feedback"}
                  </button>
                </div>
                                {openIndex === index && (
                  <div className="feedback-details">
                    <div className="feedback-section">
                      <h4>✍️ Your Answer</h4>
                      <p>{item.userAnswer}</p>
                    </div>

                    {feedback ? (
                      <>
                        <div className="feedback-section better-box">
                          <h4>🏆 Overall Score</h4>
                          <h2>{feedback.score}/100</h2>
                          <p>{feedback.grade}</p>
                          <h3>{getVerdict(feedback.score)}</h3>
                        </div>

                        <div className="feedback-section">
                          <h4>📊 Skill Breakdown</h4>
                          <p>Technical Accuracy: {feedback.technicalAccuracy}%</p>
                          <progress value={feedback.technicalAccuracy} max="100" />

                          <p>Communication: {feedback.communication}%</p>
                          <progress value={feedback.communication} max="100" />

                          <p>Confidence: {feedback.confidence}%</p>
                          <progress value={feedback.confidence} max="100" />

                          <p>Interview Readiness: {feedback.interviewReadiness}%</p>
                          <progress value={feedback.interviewReadiness} max="100" />
                        </div>

                        <div className="feedback-section correct-box">
                          <h4>✅ What You Did Well</h4>
                          <ul>
                            {feedback.strengths?.map((point, i) => (
                              <li key={i}>{point}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="feedback-section mistake-box">
                          <h4>⚠️ What You Missed</h4>
                          <ul>
                            {feedback.missingPoints?.map((point, i) => (
                              <li key={i}>{point}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="feedback-section better-box">
                          <h4>💡 Perfect Interview Answer</h4>
                          <p>{feedback.betterAnswer}</p>

                          <div className="interview-actions">
                            <button
                              className="detail-btn"
                              onClick={() =>
                                copyBetterAnswer(feedback.betterAnswer)
                              }
                            >
                              📋 Copy Better Answer
                            </button>

                            <button className="detail-btn" onClick={practiceAgain}>
                              🔁 Practice Again
                            </button>

                            <button
  className="detail-btn"
  onClick={() => improveMyAnswer(feedback)}
>
  🤖 Improve My Answer
</button>
                          </div>
                        </div>

                        <div className="feedback-section tip-box">
                          <h4>🎯 Interviewer Tip</h4>
                          <p>{feedback.interviewerTip}</p>
                        </div>

                        <div className="feedback-section better-box">
                          <h4>👨‍💼 Interviewer's Impression</h4>
                          <p>{feedback.interviewerImpression}</p>
                        </div>

                        <div className="feedback-section">
                          <h4>❓ Possible Follow-up Questions</h4>
                          <ul>
                            {feedback.followUpQuestions?.map((q, i) => (
                              <li key={i}>{q}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="feedback-section tip-box">
                          <h4>🧠 Memory Trick</h4>
                          <p>{feedback.memoryTrick}</p>
                        </div>
                        {item.commonMistakes && (
  <div className="feedback-section mistake-box">
    <h4>🚨 Common Mistakes</h4>

    <ul>
      {item.commonMistakes.map((mistake, i) => (
        <li key={i}>{mistake}</li>
      ))}
    </ul>
  </div>
)}

{item.interviewerNote && (
  <div className="feedback-section better-box">
    <h4>🗣️ Interviewer Note</h4>

    <p>{item.interviewerNote}</p>
  </div>
)}

{item.resources && (
  <div className="feedback-section tip-box">
    <h4>📚 Revision Resources</h4>

    <ul>
      {item.resources.map((resource, i) => (
        <li key={i}>{resource}</li>
      ))}
    </ul>
  </div>
)}

                        <div className="feedback-section better-box">
                          <h4>🏢 Hiring Recommendation</h4>
                          <h3>{feedback.hiringRecommendation}</h3>
                        </div>
                      </>
                    ) : (
                      <p>Click “Generate AI Feedback” to analyze this answer.</p>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}

        <div className="interview-actions">
          <button onClick={() => navigate("/interview")}>Back to Interview</button>
          <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
        </div>
      </div>
    </div>
  );
}

export default Feedback;