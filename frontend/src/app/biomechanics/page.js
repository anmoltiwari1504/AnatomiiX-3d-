import { AppShell } from "@/components/layout";
import { BiomechanicsLab } from "@/features/biomechanics/BiomechanicsLab";

export const metadata = {
  title: "Physiotherapy & Biomechanics Lab | AnatomiX 3D",
  description:
    "Explore joint movements, range of motion, anatomical planes, muscle actions, and clinical case scenarios.",
};

export default function BiomechanicsPage() {
  return (
    <AppShell>
      <BiomechanicsLab />
    </AppShell>
  );
}
