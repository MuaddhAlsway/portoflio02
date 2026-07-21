import { caseStudies } from "@/data/content";
import WorkDetail from "./WorkDetail";

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export default function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return <WorkDetail params={params} />;
}
