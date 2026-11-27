import { promises as fs } from "fs";
import path from "path";
import { z } from "zod";
import type { PublicQuizQuestion, QuizQuestion, QuizScore } from "@/types/quiz";

const QUIZ_FILE = path.join(process.cwd(), "data", "quiz.json");

const quizQuestionSchema = z.object({
  id: z.string().min(1),
  question: z.string().min(5),
  options: z.array(z.string().min(1)).min(2).max(6),
  correctIndex: z.number().int().min(0),
  explanation: z.string().min(5),
  artifactId: z.string().optional(),
});

export const answersSchema = z.object({
  answers: z.array(z.number().int().min(-1)).min(1).max(100),
});

async function readQuestions(): Promise<QuizQuestion[]> {
  const raw = await fs.readFile(QUIZ_FILE, "utf-8");
  return z.array(quizQuestionSchema).parse(JSON.parse(raw));
}

export async function getPublicQuestions(): Promise<PublicQuizQuestion[]> {
  const questions = await readQuestions();
  return questions.map(({ id, question, options, artifactId }) => ({
    id,
    question,
    options,
    artifactId,
  }));
}

export async function scoreAnswers(answers: number[]): Promise<QuizScore | null> {
  const questions = await readQuestions();
  if (answers.length !== questions.length) return null;

  const results = questions.map((question, index) => {
    const selectedIndex = answers[index];
    return {
      questionId: question.id,
      selectedIndex,
      correctIndex: question.correctIndex,
      isCorrect: selectedIndex === question.correctIndex,
      explanation: question.explanation,
    };
  });

  return {
    score: results.filter((result) => result.isCorrect).length,
    total: questions.length,
    results,
  };
}
