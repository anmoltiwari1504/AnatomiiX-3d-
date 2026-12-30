import { Suspense } from "react";
import { AppShell, Container } from "@/components/layout";
import { LoadingState } from "@/components/ui";
import { SystemDetailView } from "@/features/systems/SystemDetailView";

export const metadata = {
  title: "Anatomy System | AnatomiX 3D",
  description: "Explore structures, regions, and clinical notes for this body system.",
};

async function SystemDetailLoader({ paramsPromise }) {
  const { slug } = await paramsPromise;
  return <SystemDetailView key={slug} slug={slug} />;
}

export default function SystemDetailPage({ params }) {
  return (
    <AppShell>
      <Suspense
        fallback={
          <Container className="py-12">
            <LoadingState title="Loading body system" description="Retrieving structures..." />
          </Container>
        }
      >
        <SystemDetailLoader paramsPromise={params} />
      </Suspense>
    </AppShell>
  );
}
