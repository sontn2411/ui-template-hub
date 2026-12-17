import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Template Demo | UI Template Hub",
};

export default function TemplateDemoLayout({
  children,
}: LayoutProps<"/templates/[slug]">) {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-foreground">
      {children}
    </div>
  );
}
