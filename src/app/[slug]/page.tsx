import { notFound } from "next/navigation";
import { pages } from "@/features/navigation";
import { Screen } from "@/features/screen";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return pages.map(([, , slug]) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: pages.find((row) => row[2] === slug)?.[0] };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!pages.some((row) => row[2] === slug)) notFound();
  return <Screen slug={slug} />;
}
