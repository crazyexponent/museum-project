import { randomUUID } from "crypto";
import { promises as fs } from "fs";
import path from "path";
import type { FeedbackInput } from "@/features/feedback/schemas";
import type { Feedback } from "@/types/feedback";

const FEEDBACK_FILE = path.join(process.cwd(), "data", "feedback.json");

let writeQueue: Promise<unknown> = Promise.resolve();

export async function readFeedback(): Promise<Feedback[]> {
  try {
    const raw = await fs.readFile(FEEDBACK_FILE, "utf-8");
    return JSON.parse(raw) as Feedback[];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

export function appendFeedback(input: FeedbackInput): Promise<Feedback> {
  const task = async () => {
    const entries = await readFeedback();
    const entry: Feedback = {
      id: randomUUID(),
      name: input.name,
      email: input.email,
      rating: input.rating,
      message: input.message,
      createdAt: new Date().toISOString(),
    };
    const temporaryFile = `${FEEDBACK_FILE}.tmp`;
    await fs.writeFile(
      temporaryFile,
      `${JSON.stringify([...entries, entry], null, 2)}\n`,
      "utf-8",
    );
    await fs.rename(temporaryFile, FEEDBACK_FILE);
    return entry;
  };
  const run = writeQueue.then(task, task);
  writeQueue = run.catch(() => undefined);
  return run;
}
