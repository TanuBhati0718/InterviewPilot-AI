import { fallbackQuestions } from "./questionBank";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

function normalizeQuestions(list, company, category, difficulty) {
  return list.map((item, index) => ({
    id: Date.now() + index,
    company: item.company || company,
    category: item.category || category,
    difficulty: item.difficulty || difficulty,
    topic: item.topic || category,
    question:
      item.question ||
      item.title ||
      item.prompt ||
      `Interview question ${index + 1}`,
    idealAnswer:
      item.idealAnswer ||
      item.answer ||
      item.explanation ||
      item.solution ||
      "Answer not available.",
    keywords: item.keywords || item.tags || [],
  }));
}

export async function generateInterviewQuestions(company, category, difficulty, count) {
  try {
    if (!API_KEY) throw new Error("API key missing");

    const prompt = `
Generate exactly ${count} unique ${difficulty} interview questions for ${company}.
Category: ${category}

Rules:
- Every question must be different.
- Do not repeat questions.
- Cover different important topics of ${category}.
- Answer must be actual interview-ready answer.
- Do not write generic lines like "A good answer should..."
- Return ONLY valid JSON array. No markdown.

Each object:
{
  "company": "${company}",
  "category": "${category}",
  "difficulty": "${difficulty}",
  "topic": "specific topic name",
  "question": "question text only",
  "idealAnswer": "actual answer in 4-6 clear lines",
  "keywords": ["keyword1", "keyword2", "keyword3", "keyword4"]
}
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
    if (!res.ok) throw new Error("Gemini busy");

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "[]";
    const clean = text.replace(/```json/g, "").replace(/```/g, "").trim();
    const parsed = JSON.parse(clean);

    return parsed.length > 0
      ? normalizeQuestions(parsed, company, category, difficulty)
      : fallbackQuestions(company, category, difficulty, count);
  } catch {
    return fallbackQuestions(company, category, difficulty, count);
  }
}

export async function generateBankQuestions(company, category, difficulty, count) {
  return generateInterviewQuestions(company, category, difficulty, count);
}