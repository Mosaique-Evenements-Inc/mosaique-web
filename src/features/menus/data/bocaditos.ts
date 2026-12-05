import type { MenuProvider } from "../types/index.ts";

export const bocaditosMenu = {
  id: "bocaditos",
  slug: "bocaditos",
  config: {
    appearance: "tree",
    backgroundColor: "var(--color-background)",
    surfaceColor: "var(--color-surface)",
    textColor: "var(--color-text-primary)",
    mutedTextColor: "var(--color-text-primary)",
    accentColor: "var(--color-accent-text)",
  },
  menu: {
    sections: [
      {
        id: "combos",
        items: [
          { id: "large-combo", price: 28 },
          { id: "small-combo", price: 15 },
          { id: "three-bite-combo", price: 8 },
        ],
      },
      {
        id: "portions",
        items: [
          { id: "salchipapa", price: 12 },
          { id: "tacos-de-carnita", price: 10 },
          { id: "tequenos", price: 8 },
          { id: "empanadas", price: 8 },
          { id: "chicken-pastelitos", price: 8 },
        ],
      },
    ],
  },
} satisfies MenuProvider;
