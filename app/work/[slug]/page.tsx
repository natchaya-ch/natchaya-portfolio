import { redirect } from "next/navigation";
import { projects } from "@/lib/data";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

// Projects open inline on the single page; old links jump to the project there.
export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  redirect(projects.some((p) => p.slug === slug) ? `/#${slug}` : "/#work");
}
