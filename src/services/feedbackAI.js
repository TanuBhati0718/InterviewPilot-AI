const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

function localFallback(question, userAnswer) {
  return {
    score: 80,
    technicalAccuracy: 78,
    communication: 82,
    confidence: 80,
    interviewReadiness: 79,
    grade: "Good, Needs Polish",
    strengths: [
      "You attempted the answer clearly.",
      "Your answer is understandable."
    ],
    missingPoints: [
      "Add more technical keywords.",
      "Add one short example.",
      "Structure answer as definition → points → example."
    ],
    betterAnswer:
      `This question asks: "${question}". A good interview answer should start with a direct definition, explain 2-3 important technical points, and include one simple example.`,
    interviewerTip:
      "Do not write a very long answer. Keep it clear, technical, and structured.",
    interviewerImpression:
      "Your answer shows basic understanding, but it needs more interview-level technical depth.",
    followUpQuestions: [
      "Can you explain this with an example?",
      "What is its real-world use?",
      "What are its advantages and limitations?"
    ],
    memoryTrick:
      "Definition → Key Points → Example → Use Case",
    hiringRecommendation:
      "Can improve before next round"
  };
}

export async function evaluateInterviewAnswer(question, idealAnswer, userAnswer) {
  try {
    if (!API_KEY) throw new Error("API key missing");

    const prompt = `
You are an expert technical interviewer.

Evaluate the candidate answer and create a complete feedback report.

IMPORTANT:
- Do NOT copy the expected answer if it looks generic.
- Do NOT say "A strong answer should explain..."
- Always write the actual perfect answer yourself.
- Give specific missing points based on the question.
- Give follow-up questions related to the same topic.

Question:
${question}

Candidate Answer:
${userAnswer}

Return ONLY valid JSON. No markdown.

JSON format:
{
  "score": 0-100,
  "technicalAccuracy": 0-100,
  "communication": 0-100,
  "confidence": 0-100,
  "interviewReadiness": 0-100,
  "grade": "Excellent / Good, Needs Polish / Needs Improvement",
  "strengths": ["specific strength 1", "specific strength 2"],
  "missingPoints": ["specific missing point 1", "specific missing point 2"],
  "betterAnswer": "Write the actual perfect interview answer in simple English.",
  "interviewerTip": "one practical improvement tip",
  "interviewerImpression": "If I were interviewing you, my impression would be...",
  "followUpQuestions": ["follow-up 1", "follow-up 2", "follow-up 3"],
  "memoryTrick": "short useful memory trick",
  "hiringRecommendation": "Recommended / Can improve before next round / Needs practice"
}
`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      }
    );

    const data = await res.json();
    if (!res.ok) throw new Error("Gemini failed");

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    const clean = text.replace(/```json/g, "").replace(/```/g, "").trim();

    return JSON.parse(clean);
  } catch {
    return localFallback(question, userAnswer);
  }
}