import { AppShell } from "@/components/layout";
import { SystemsExplorer } from "@/features/systems/SystemsExplorer";

export const metadata = {
  title: "Body Systems & Anatomy Database | AnatomiX 3D",
  description:
    "Explore all 10 human body systems, filter anatomical structures, and study clinical details.",
};

export default function SystemsPage() {
  return (
    <AppShell>
      <SystemsExplorer />
    </AppShell>
  );
}
