import { AppShell } from "@/components/layout";
import { StudyLibrary } from "@/features/study/StudyLibrary";

export const metadata = {
  title: "Study Library & Exam Prep | AnatomiX 3D",
  description:
    "Study notes, active-recall flashcards, bookmarks, and backend-validated anatomy quizzes.",
};

export default function StudyPage() {
  return (
    <AppShell>
      <StudyLibrary />
    </AppShell>
  );
}
