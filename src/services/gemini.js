export {
  generateInterviewQuestions,
  generateBankQuestions,
} from "./questionGenerator";

export { evaluateInterviewAnswer } from "./feedbackAI";

export { analyzeResumeWithAI } from "./resumeAI";

export async function generateAnswerForQuestion(question, category = "DSA") {
  const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

  try {
    if (!API_KEY) throw new Error("API key missing");

    const prompt = `
Give a short interview-ready answer.

Category: ${category}
Question: ${question}

Return only plain text. No markdown.
Answer should include:
definition, 2-3 key points, and one simple example if possible.
`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
      }
    );

    const data = await res.json();
    if (!res.ok) throw new Error("Gemini failed");

    return data.candidates?.[0]?.content?.parts?.[0]?.text || "Answer not available.";
  } catch {
    return `A good answer for "${question}" should include a clear definition, important points, and one simple example.`;
  }
}