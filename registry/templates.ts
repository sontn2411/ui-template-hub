import type { ComponentType } from "react";
import CenteredLoginDemo from "@/showcase/templates/login/centered/demo";
import SplitLoginDemo from "@/showcase/templates/login/split/demo";

export interface TemplateVariantItem {
  slug: string;
  variant: string;
  title: string;
  description: string;
  Component: ComponentType;
}

export const TEMPLATE_SHOWCASE_ITEMS: TemplateVariantItem[] = [
  {
    slug: "login",
    variant: "centered",
    title: "Centered Card",
    description: "Clean centered login card with OAuth and password toggle",
    Component: CenteredLoginDemo,
  },
  {
    slug: "login",
    variant: "split",
    title: "Split Screen",
    description: "Two-column layout with brand panel and workspace sign-in",
    Component: SplitLoginDemo,
  },
];

export function getTemplateVariants(slug: string) {
  return TEMPLATE_SHOWCASE_ITEMS.filter((item) => item.slug === slug);
}

export function getTemplateShowcaseItem(slug: string, variant: string) {
  return TEMPLATE_SHOWCASE_ITEMS.find(
    (item) => item.slug === slug && item.variant === variant
  );
}
