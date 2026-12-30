import { AppShell } from "@/components/layout";
import { MuscleViewerWorkspace } from "@/features/muscles/MuscleViewerWorkspace";

export const metadata = {
  title: "3D Muscular System Viewer | AnatomiX 3D",
  description:
    "Interactive 3D human muscular system viewer with individual muscle selection, origin, insertion, action, innervation, and blood supply.",
};

export default function MusclesPage() {
  return (
    <AppShell>
      <MuscleViewerWorkspace />
    </AppShell>
  );
}
