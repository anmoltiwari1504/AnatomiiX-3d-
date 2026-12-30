import { Suspense } from "react";
import { AppShell, Container } from "@/components/layout";
import { LoadingState } from "@/components/ui";
import { StructureDetailView } from "@/features/systems/StructureDetailView";

export const metadata = {
  title: "Structure Details | AnatomiX 3D",
  description: "Detailed anatomical reference, relationships, and clinical relevance.",
};

async function StructureDetailLoader({ paramsPromise }) {
  const { structureId } = await paramsPromise;
  return <StructureDetailView key={structureId} structureId={structureId} />;
}

export default function StructureDetailPage({ params }) {
  return (
    <AppShell>
      <Suspense
        fallback={
          <Container className="py-12">
            <LoadingState
              title="Loading anatomical structure"
              description="Fetching clinical details..."
            />
          </Container>
        }
      >
        <StructureDetailLoader paramsPromise={params} />
      </Suspense>
    </AppShell>
  );
}
