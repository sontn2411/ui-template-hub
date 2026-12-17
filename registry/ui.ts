import dynamic from "next/dynamic";
import { createElement, type ComponentType } from "react";

const NavigationBarsV2Demo = dynamic(
  () => import("@/showcase/ui/navigationBarsv2/demo")
);
const AnimatedSearchBarDemo = dynamic(
  () => import("@/showcase/ui/animatedSearchBar/demo")
);
const SidebarDemo = dynamic(() => import("@/showcase/ui/sidebar/demo"));
const CartDemo = dynamic(() => import("@/showcase/ui/cart/demo"));

function AnimatedSearchBarThumbnail() {
  return createElement(AnimatedSearchBarDemo, { defaultExpanded: true });
}

function SidebarThumbnail() {
  return createElement(SidebarDemo, { defaultExpanded: true });
}

function CartThumbnail() {
  return createElement(CartDemo, { isThumbnail: true });
}

export interface UiShowcaseItem {
  slug: string;
  title: string;
  canvasWidth?: number;
  Component: ComponentType;
  Thumbnail?: ComponentType;
}

export const UI_SHOWCASE_ITEMS: UiShowcaseItem[] = [
  {
    slug: "navigationBarsv2",
    title: "Navigation Bars v2",
    canvasWidth: 1040,
    Component: NavigationBarsV2Demo,
  },
  {
    slug: "animatedSearchBar",
    title: "Animated Search Bar",
    canvasWidth: 780,
    Component: AnimatedSearchBarDemo,
    Thumbnail: AnimatedSearchBarThumbnail,
  },
  {
    slug: "sidebar",
    title: "Glass Sidebar",
    canvasWidth: 1120,
    Component: SidebarDemo,
    Thumbnail: SidebarThumbnail,
  },
  {
    slug: "cart",
    title: "Flying Bag Cart",
    canvasWidth: 860,
    Component: CartDemo,
    Thumbnail: CartThumbnail,
  },
];

export function getUiShowcaseItem(slug: string) {
  return UI_SHOWCASE_ITEMS.find((item) => item.slug === slug);
}
