import type { ComponentType } from "react";
import NavigationBarsV2Demo from "@/showcase/ui/navigationBarsv2/demo";

export interface UiShowcaseItem {
  slug: string;
  title: string;
  description: string;
  canvasWidth?: number;
  Component: ComponentType;
}

export const UI_SHOWCASE_ITEMS: UiShowcaseItem[] = [
  {
    slug: "navigationBarsv2",
    title: "Navigation Bars v2",
    description: "Three animated dock navbars with spotlight, curved notch, and gooey liquid effects",
    canvasWidth: 1040,
    Component: NavigationBarsV2Demo,
  },
];

export function getUiShowcaseItem(slug: string) {
  return UI_SHOWCASE_ITEMS.find((item) => item.slug === slug);
}
