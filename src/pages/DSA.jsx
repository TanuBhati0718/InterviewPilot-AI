import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateAnswerForQuestion } from "../services/gemini";

function DSA() {
  const navigate = useNavigate();

  const defaultProblems = [
    {
      id: 1,
      company: "General",
      category: "DSA",
      difficulty: "Easy",
      topic: "Array",
      question: "Two Sum",
      idealAnswer:
        "Use a hash map to store previous numbers and find the complement in O(n).",
      link: "https://leetcode.com/problems/two-sum/",
      hint: "Use hashmap to store previous numbers.",
    },
    {
      id: 2,
      company: "General",
      category: "DSA",
      difficulty: "Easy",
      topic: "Array",
      question: "Best Time to Buy and Sell Stock",
      idealAnswer:
        "Track the minimum price so far and calculate maximum profit at each step.",
      link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
      hint: "Track minimum price and maximum profit.",
    },
    {
      id: 3,
      company: "General",
      category: "DSA",
      difficulty: "Easy",
      topic: "Two Pointers",
      question: "Merge Sorted Array",
      idealAnswer: "Use three pointers and fill nums1 from the end.",
      link: "https://leetcode.com/problems/merge-sorted-array/",
      hint: "Start filling from the end.",
    },
    {
      id: 4,
      company: "General",
      category: "DSA",
      difficulty: "Medium",
      topic: "Two Pointers",
      question: "3Sum",
      idealAnswer:
        "Sort the array, fix one number, and use two pointers to find pairs.",
      link: "https://leetcode.com/problems/3sum/",
      hint: "Sort array, fix one element, use two pointers.",
    },
    {
      id: 5,
      company: "General",
      category: "DSA",
      difficulty: "Easy",
      topic: "Searching",
      question: "Binary Search",
      idealAnswer:
        "Use low, high and mid to divide search space by half in O(log n).",
      link: "https://leetcode.com/problems/binary-search/",
      hint: "Use low, high and mid.",
    },
    {
      id: 6,
      company: "General",
      category: "DSA",
      difficulty: "Medium",
      topic: "Kadane Algorithm",
      question: "Maximum Subarray",
      idealAnswer:
        "Use Kadane’s algorithm by tracking current sum and maximum sum.",
      link: "https://leetcode.com/problems/maximum-subarray/",
      hint: "Keep current sum and best sum.",
    },
  ];

  const savedBank = JSON.parse(localStorage.getItem("questionBank")) || [];
  const dsaBank = savedBank.filter(
    (item) => item.category === "DSA" || item.category === "C++"
  );

  const allProblems = dsaBank.length > 0 ? dsaBank : defaultProblems;

  const [difficulty, setDifficulty] = useState("All");
  const [search, setSearch] = useState("");
  const [showAnswerIndex, setShowAnswerIndex] = useState(null);
  const [aiAnswers, setAiAnswers] = useState({});
  const [loadingAnswer, setLoadingAnswer] = useState(null);
  const [completed, setCompleted] = useState(
    JSON.parse(localStorage.getItem("completedDSA")) || []
  );

  const filteredProblems = allProblems.filter((problem) => {
    const matchesDifficulty =
      difficulty === "All" || problem.difficulty === difficulty;

    const text = `${problem.question} ${problem.topic || ""} ${
      problem.company || ""
    } ${problem.category || ""}`.toLowerCase();

    return matchesDifficulty && text.includes(search.toLowerCase());
  });

  async function generateAIAnswer(problem, index) {
    setLoadingAnswer(index);

    const answer = await generateAnswerForQuestion(
      problem.question,
      problem.category || "DSA"
    );

    setAiAnswers({
      ...aiAnswers,
      [index]: answer,
    });

    setShowAnswerIndex(index);
    setLoadingAnswer(null);
  }

  function markDone(problem) {
    const key = problem.id || problem.question;

    if (completed.includes(key)) {
      alert("Already completed!");
      return;
    }

    const updatedCompleted = [...completed, key];
    setCompleted(updatedCompleted);
    localStorage.setItem("completedDSA", JSON.stringify(updatedCompleted));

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
        xp: oldProgress.xp + 5,
      })
    );

    alert("Problem completed! +5 XP");
  }

  function randomQuestion() {
    if (filteredProblems.length === 0) return;

    const randomIndex = Math.floor(Math.random() * filteredProblems.length);
    const element = document.getElementById(`problem-${randomIndex}`);

    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function clearCompleted() {
    localStorage.removeItem("completedDSA");
    setCompleted([]);
    alert("DSA progress reset!");
  }

  return (
    <div className="dashboard">
      <button className="back-btn" onClick={() => navigate("/dashboard")}>
        ← Back
      </button>

      <h1>💻 DSA Practice</h1>

      <p className="dashboard-subtitle">
        Practice coding questions and AI-generated DSA interview questions.
      </p>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>📚 Total Questions</h3>
          <p>{allProblems.length}</p>
        </div>

        <div className="stat-card">
          <h3>✅ Completed</h3>
          <p>{completed.length}</p>
        </div>

        <div className="stat-card">
          <h3>🎯 Showing</h3>
          <p>{filteredProblems.length}</p>
        </div>

        <div className="stat-card">
          <h3>⭐ Source</h3>
          <p>{dsaBank.length > 0 ? "AI Bank" : "Default"}</p>
        </div>
      </div>

      <div className="interview-box">
        <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
          <option>All</option>
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>

        <input
          type="text"
          placeholder="Search topic, company, or question..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="interview-actions">
          <button className="detail-btn" onClick={randomQuestion}>
            🎲 Random Question
          </button>

          <button
            className="detail-btn"
            onClick={() => window.open("https://leetcode.com/problemset/", "_blank")}
          >
            💻 Open LeetCode
          </button>

          <button className="reset-btn" onClick={clearCompleted}>
            Reset DSA Progress
          </button>
        </div>
      </div>

      <div className="feedback-card">
        {filteredProblems.length === 0 ? (
          <p>No matching questions found.</p>
        ) : (
          filteredProblems.map((problem, index) => {
            const key = problem.id || problem.question;

            return (
              <div className="answer-review" id={`problem-${index}`} key={key}>
                <h3>
                  {index + 1}. {problem.question}
                </h3>

                <p>
                  <strong>Difficulty:</strong> {problem.difficulty}
                </p>

                <p>
                  <strong>Topic:</strong> {problem.topic || problem.category}
                </p>

                <p>
                  <strong>Company:</strong> {problem.company || "General"}
                </p>

                {problem.hint && (
                  <p>
                    <strong>Hint:</strong> {problem.hint}
                  </p>
                )}

                {showAnswerIndex === index && (
                  <div className="feedback-section better-box">
                    <h4>💡 AI Answer / Approach</h4>
                    <p>
                      {aiAnswers[index] ||
                        problem.idealAnswer ||
                        problem.answer ||
                        problem.explanation ||
                        "Click Generate AI Answer."}
                    </p>
                  </div>
                )}

                <div className="interview-actions">
                  <button
                    className="detail-btn"
                    onClick={() => generateAIAnswer(problem, index)}
                    disabled={loadingAnswer === index}
                  >
                    {loadingAnswer === index
                      ? "Generating..."
                      : "✨ Generate AI Answer"}
                  </button>

                  <button
                    className="detail-btn"
                    onClick={() =>
                      setShowAnswerIndex(showAnswerIndex === index ? null : index)
                    }
                  >
                    {showAnswerIndex === index ? "Hide Answer" : "Show Saved Answer"}
                  </button>

                  {problem.link && (
                    <button
                      className="detail-btn"
                      onClick={() => window.open(problem.link, "_blank")}
                    >
                      Open Problem
                    </button>
                  )}

                  <button className="auth-btn" onClick={() => markDone(problem)}>
                    {completed.includes(key) ? "Completed ✅" : "Mark Done"}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default DSA;