import { AppShell } from "@/components/layout";
import { AdminDashboard } from "@/features/admin/AdminDashboard";

export const metadata = {
  title: "Admin Console | AnatomiX 3D",
  description:
    "Role-based administration for anatomy structures, 3D mesh mappings, quizzes, and audit logs.",
};

export default function AdminPage() {
  return (
    <AppShell>
      <AdminDashboard />
    </AppShell>
  );
}
