import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

export function AppShell({ children, onOpenRoadmap }) {
  return (
    <div className="relative flex min-h-screen flex-col bg-bg-primary text-text-primary">
      <Navbar onOpenRoadmap={onOpenRoadmap} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
