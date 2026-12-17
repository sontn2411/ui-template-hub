import { notFound, redirect } from "next/navigation";
import { getTemplateVariants, TEMPLATE_SHOWCASE_ITEMS } from "@/registry/templates";

export function generateStaticParams() {
  const slugs = Array.from(
    new Set(TEMPLATE_SHOWCASE_ITEMS.map((item) => item.slug))
  );
  return slugs.map((slug) => ({ slug }));
}

export default async function TemplateGroupPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const variants = getTemplateVariants(slug);

  if (variants.length === 0) {
    notFound();
  }

  redirect(`/templates/${slug}/${variants[0].variant}`);
}
