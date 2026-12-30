import { AppShell } from "@/components/layout";
import { SkeletonViewerWorkspace } from "@/features/skeleton/SkeletonViewerWorkspace";

export const metadata = {
  title: "3D Skeleton Viewer | AnatomiX 3D",
  description:
    "Interactive 3D human skeleton viewer with bone selection, isolation, and clinical osteology notes.",
};

export default function ViewerPage() {
  return (
    <AppShell>
      <SkeletonViewerWorkspace />
    </AppShell>
  );
}
