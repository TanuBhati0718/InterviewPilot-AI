import { generateInterviewQuestions } from "./gemini";

const CACHE_PREFIX = "QUESTION_BANK_";

export async function getQuestionBank(
  company,
  category,
  difficulty,
  count = 20
) {
  const key = `${CACHE_PREFIX}${company}_${category}_${difficulty}`;

  const cached = localStorage.getItem(key);

  if (cached) {
    return JSON.parse(cached);
  }

  const questions = await generateInterviewQuestions(
    company,
    category,
    difficulty,
    count
  );

  localStorage.setItem(key, JSON.stringify(questions));

  return questions;
}

export function clearQuestionCache() {
  Object.keys(localStorage).forEach((key) => {
    if (key.startsWith(CACHE_PREFIX)) {
      localStorage.removeItem(key);
    }
  });
}