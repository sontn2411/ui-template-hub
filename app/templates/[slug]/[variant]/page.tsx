import { readFile } from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import DemoSettingsPanel from "@/components/DemoSettingsPanel";
import {
  getTemplateShowcaseItem,
  TEMPLATE_SHOWCASE_ITEMS,
} from "@/registry/templates";

async function getTemplateCode(slug: string, variant: string) {
  "use cache";
  const fullDir = path.join(
    process.cwd(),
    "showcase",
    "templates",
    slug,
    variant
  );
  const [reactCode, htmlCode] = await Promise.all([
    readFile(path.join(fullDir, "demo.tsx"), "utf8"),
    readFile(path.join(fullDir, "index.html"), "utf8"),
  ]);
  return { reactCode, htmlCode };
}

export function generateStaticParams() {
  return TEMPLATE_SHOWCASE_ITEMS.map(({ slug, variant }) => ({
    slug,
    variant,
  }));
}

export default async function TemplateVariantPage({
  params,
}: {
  params: Promise<{ slug: string; variant: string }>;
}) {
  const { slug, variant } = await params;
  const item = getTemplateShowcaseItem(slug, variant);

  if (!item) {
    notFound();
  }

  const { reactCode, htmlCode } = await getTemplateCode(slug, variant);
  const Demo = item.Component;

  return (
    <div className="flex w-full flex-1 flex-col font-sans">
      <Demo />
      <DemoSettingsPanel
        title={`Login · ${item.title}`}
        reactCode={reactCode}
        htmlCode={htmlCode}
      />
    </div>
  );
}
