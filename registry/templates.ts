import dynamic from "next/dynamic";
import { createElement, type ComponentType } from "react";

const LampLoginDemo = dynamic(
  () => import("@/showcase/templates/login/lamp/demo")
);

export interface TemplateVariantItem {
  slug: string;
  variant: string;
  title: string;
  Component: ComponentType;
  Thumbnail?: ComponentType;
}

function LampThumbnail() {
  return createElement(LampLoginDemo, { defaultOn: true });
}

export const TEMPLATE_SHOWCASE_ITEMS: TemplateVariantItem[] = [
  {
    slug: "login",
    variant: "lamp",
    title: "Lamp",
    Component: LampLoginDemo,
    Thumbnail: LampThumbnail,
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
