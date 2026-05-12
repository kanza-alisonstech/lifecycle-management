import { createFileRoute, notFound } from "@tanstack/react-router";
import { getModule } from "@/lib/modules";
import { CrudModule } from "@/components/CrudModule";

export const Route = createFileRoute("/_app/m/$slug")({
  component: ModulePage,
});

function ModulePage() {
  const { slug } = Route.useParams();
  const m = getModule(slug);
  if (!m) throw notFound();
  return <CrudModule module={m} />;
}
