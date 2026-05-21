import type { Metadata } from "next";
import QuizBoard from "@/components/QuizBoard";

export const metadata: Metadata = {
  title: "Cat Quiz — trivia & 'which cat are you?'",
  description:
    "Test your cat knowledge with a trivia quiz, or find out which cat personality you are. Free, shareable cat quizzes.",
};

export default function QuizPage() {
  return (
    <section>
      <h1 className="text-2xl font-bold mb-1">Cat Quiz 🎓</h1>
      <p className="opacity-60 mb-6 text-sm">
        How well do you know cats? Test your trivia, or discover your inner cat.
      </p>
      <QuizBoard />
    </section>
  );
}
