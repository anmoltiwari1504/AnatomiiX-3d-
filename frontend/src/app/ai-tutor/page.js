import { AppShell } from "@/components/layout";
import { AiTutorWorkspace } from "@/features/ai-tutor/AiTutorWorkspace";

export const metadata = {
  title: "AI Anatomy Tutor | AnatomiX 3D",
  description:
    "Context-aware Gemini AI Anatomy Tutor for BPT, physiotherapy, nursing, and medical students.",
};

export default function AiTutorPage() {
  return (
    <AppShell>
      <AiTutorWorkspace />
    </AppShell>
  );
}
