import type { MenuProvider } from "../types/index.ts";

export const bocaditosMenu = {
  id: "bocaditos",
  slug: "noche-velitas",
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
          {
            id: "large-combo",
            price: 28,
            imageId: "bocaditos-combo-familiar",
            imageIllustrative: true,
          },
          {
            id: "small-combo",
            price: 15,
            imageId: "bocaditos-combo-navidad",
            imageIllustrative: true,
          },
          {
            id: "three-bite-combo",
            price: 8,
            imageId: "bocaditos-combo-el-ausente",
            imageIllustrative: true,
          },
        ],
      },
      {
        id: "portions",
        items: [
          {
            id: "salchipapa",
            price: 12,
            imageId: "bocaditos-salchipapa",
            imageIllustrative: true,
          },
          {
            id: "tacos-de-carnita",
            price: 10,
            imageId: "bocaditos-tacos-de-carnita",
            imageIllustrative: true,
          },
          { id: "tequenos", price: 8, imageId: "bocaditos-tequenos", imageIllustrative: true },
          {
            id: "empanadas",
            price: 8,
            imageId: "bocaditos-empanadas",
            imageIllustrative: true,
          },
          {
            id: "chicken-pastelitos",
            price: 8,
            imageId: "bocaditos-pastelitos-de-pollo",
            imageIllustrative: true,
          },
        ],
      },
    ],
  },
} satisfies MenuProvider;
