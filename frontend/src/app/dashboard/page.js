import { AppShell } from "@/components/layout";
import { StudentDashboard } from "@/features/dashboard/StudentDashboard";

export const metadata = {
  title: "Student Dashboard | AnatomiX 3D",
  description:
    "Track your anatomy learning progress, saved structures, quiz accuracy, and study streak.",
};

export default function DashboardPage() {
  return (
    <AppShell>
      <StudentDashboard />
    </AppShell>
  );
}
