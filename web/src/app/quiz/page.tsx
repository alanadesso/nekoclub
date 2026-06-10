import type { Metadata } from "next";
import QuizBoard from "@/components/QuizBoard";

export const metadata: Metadata = {
  title: "Cat Quiz — trivia & 'which cat are you?'",
  description:
    "Test your cat knowledge with a trivia quiz, or find out which cat personality you are. Free, shareable cat quizzes.",
  openGraph: {
    title: "The NekoClub Cat Quiz 🎓",
    description:
      "Think you know cats? Prove it — randomised trivia plus a 'which cat are you?' personality test with a shareable result.",
    type: "website",
  },
};

export default function QuizPage() {
  return (
    <section>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">Cat Quiz</p>
      <h1 className="font-display mb-2">How well do you know cats? 🎓</h1>
      <p className="text-sm text-foreground/70 mb-6">
        Test your trivia, or discover your inner cat.
      </p>
      <QuizBoard />
    </section>
  );
}
