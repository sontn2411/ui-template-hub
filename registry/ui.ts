import type { ComponentType } from "react";
import NavbarDemo from "@/showcase/ui/navbar/demo";

export interface UiShowcaseItem {
  slug: string;
  title: string;
  description: string;
  Component: ComponentType;
}

export const UI_SHOWCASE_ITEMS: UiShowcaseItem[] = [
  {
    slug: "navbar",
    title: "Navbar",
    description: "Responsive sticky navigation bar with mobile drawer",
    Component: NavbarDemo,
  },
];

export function getUiShowcaseItem(slug: string) {
  return UI_SHOWCASE_ITEMS.find((item) => item.slug === slug);
}
