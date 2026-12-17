import { readFile } from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import DemoSettingsPanel from "@/components/DemoSettingsPanel";
import { getUiShowcaseItem, UI_SHOWCASE_ITEMS } from "@/registry/ui";

async function getShowcaseCode(slug: string) {
  "use cache";
  const fullDir = path.join(process.cwd(), "showcase", "ui", slug);
  const [reactCode, htmlCode] = await Promise.all([
    readFile(path.join(fullDir, "demo.tsx"), "utf8"),
    readFile(path.join(fullDir, "index.html"), "utf8"),
  ]);
  return { reactCode, htmlCode };
}

export function generateStaticParams() {
  return UI_SHOWCASE_ITEMS.map(({ slug }) => ({ slug }));
}

export default async function ComponentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getUiShowcaseItem(slug);

  if (!item) {
    notFound();
  }

  const { reactCode, htmlCode } = await getShowcaseCode(item.slug);
  const Demo = item.Component;

  return (
    <div className="flex w-full flex-1 flex-col font-sans">
      <Demo />
      <DemoSettingsPanel
        title={item.title}
        reactCode={reactCode}
        htmlCode={htmlCode}
      />
    </div>
  );
}
