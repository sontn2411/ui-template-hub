import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Component Demo | UI Template Hub",
};

export default function ComponentDemoLayout({
  children,
}: LayoutProps<"/components/[slug]">) {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {children}
    </div>
  );
}
