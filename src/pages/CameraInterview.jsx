import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { questions } from "../data/questions";

function CameraInterview() {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const savedBank = JSON.parse(localStorage.getItem("questionBank")) || [];
  const fallbackQuestions = questions.slice(0, 20);

  const bank = savedBank.length > 0 ? savedBank : fallbackQuestions;

  const cameraQuestions = [...bank]
    .sort(() => Math.random() - 0.5)
    .slice(0, Math.min(50, bank.length));

  const [cameraOn, setCameraOn] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isListening, setIsListening] = useState(false);

  const currentQuestion = cameraQuestions[currentIndex];

  async function startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      streamRef.current = stream;
      videoRef.current.srcObject = stream;
      setCameraOn(true);
    } catch {
      alert("Camera or microphone permission denied.");
    }
  }

  function stopCamera() {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraOn(false);
  }

  function saveAnswer(value) {
    setAnswers({
      ...answers,
      [currentIndex]: value,
    });
  }

  function speakQuestion() {
    if (!currentQuestion) return;

    const speech = new SpeechSynthesisUtterance(currentQuestion.question);
    speech.lang = "en-IN";
    window.speechSynthesis.speak(speech);
  }

  function speakAnswer() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice input works best in Chrome.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.continuous = false;

    setIsListening(true);

    recognition.onresult = (event) => {
      const spokenText = event.results[0][0].transcript;
      const oldAnswer = answers[currentIndex] || "";
      saveAnswer(oldAnswer ? `${oldAnswer} ${spokenText}` : spokenText);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
      alert("Voice input failed. Try speaking clearly.");
    };

    recognition.onend = () => setIsListening(false);

    recognition.start();
  }

  function nextQuestion() {
    if (currentIndex < cameraQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  }

  function previousQuestion() {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  }

  function endInterview() {
    stopCamera();

    const answeredCount = Object.values(answers).filter(
      (ans) => ans.trim().length > 0
    ).length;

    if (answeredCount === 0) {
      alert("Please answer at least one question before submitting.");
      return;
    }

    const totalQuestions = cameraQuestions.length;
    const completion = Math.round((answeredCount / totalQuestions) * 100);

    const avgLength =
      Object.values(answers).reduce((sum, ans) => sum + ans.length, 0) /
      answeredCount;

    const technical = Math.min(95, Math.max(50, Math.round(avgLength / 2)));
    const communication = Math.min(95, Math.max(55, completion));
    const confidence = cameraOn ? 82 : 65;
    const eyeContact = cameraOn ? 80 : 60;

    const score = Math.round(
      (technical + communication + confidence + eyeContact) / 4
    );

    localStorage.setItem(
      "cameraResult",
      JSON.stringify({
        score,
        technical,
        communication,
        confidence,
        eyeContact,
        interviewReadiness: score,
        answeredCount,
        totalQuestions,
        recommendation:
          score >= 85
            ? "Recommended for next round"
            : score >= 70
            ? "Good, but needs more practice"
            : "Needs improvement before next round",
      })
    );

    localStorage.setItem("cameraAnswers", JSON.stringify(answers));
    localStorage.setItem("cameraQuestions", JSON.stringify(cameraQuestions));

    navigate("/camera-result");
  }

  return (
    <div className="dashboard">
      <button className="back-btn" onClick={() => navigate("/dashboard")}>
        ← Back
      </button>

      <h1>🎥 Camera Mock Interview</h1>

      <p className="dashboard-subtitle">
        Practice with camera, voice, and random AI question bank.
      </p>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>📚 Questions</h3>
          <p>{cameraQuestions.length}</p>
        </div>

        <div className="stat-card">
          <h3>✅ Answered</h3>
          <p>{Object.keys(answers).length}</p>
        </div>

        <div className="stat-card">
          <h3>⭐ Source</h3>
          <p>{savedBank.length > 0 ? "AI Bank" : "Default"}</p>
        </div>

        <div className="stat-card">
          <h3>🎯 Mode</h3>
          <p>Camera</p>
        </div>
      </div>

      <div className="interview-box">
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          style={{
            width: "100%",
            maxWidth: "650px",
            borderRadius: "20px",
            background: "#111",
          }}
        />

        <div className="interview-actions">
          {!cameraOn ? (
            <button className="auth-btn" onClick={startCamera}>
              🎥 Start Camera
            </button>
          ) : (
            <button className="reset-btn" onClick={stopCamera}>
              ⛔ Stop Camera
            </button>
          )}
        </div>

        {currentQuestion && (
          <div className="feedback-card">
            <h2>
              Question {currentIndex + 1} of {cameraQuestions.length}
            </h2>

            <p>
              <strong>{currentQuestion.question}</strong>
            </p>

            <p>
              <strong>Category:</strong> {currentQuestion.category || "General"}{" "}
              | <strong>Difficulty:</strong>{" "}
              {currentQuestion.difficulty || "Mixed"}
            </p>

            <textarea
              placeholder="Type your answer here or use Speak Answer..."
              value={answers[currentIndex] || ""}
              onChange={(e) => saveAnswer(e.target.value)}
            />

            <p>
              <strong>Word Count:</strong>{" "}
              {(answers[currentIndex] || "").trim()
                ? (answers[currentIndex] || "").trim().split(/\s+/).length
                : 0}
            </p>

            <div className="interview-actions">
              <button className="detail-btn" onClick={speakQuestion}>
                🔊 Speak Question
              </button>

              <button className="detail-btn" onClick={speakAnswer}>
                {isListening ? "🎙 Listening..." : "🎤 Speak Answer"}
              </button>

              <button className="detail-btn" onClick={previousQuestion}>
                Previous
              </button>

              <button className="detail-btn" onClick={nextQuestion}>
                Next
              </button>
            </div>

            <button className="auth-btn" onClick={endInterview}>
              Submit Camera Interview
            </button>
          </div>
        )}

        <div className="feedback-section tip-box">
          <h4>🎯 Interview Tip</h4>
          <p>
            Answer at least a few questions before submitting. Score will now
            depend on answered questions, answer length, camera status, and
            completion.
          </p>
        </div>
      </div>
    </div>
  );
}

export default CameraInterview;