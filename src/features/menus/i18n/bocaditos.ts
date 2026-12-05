import type { LocaleDictionaries } from "../../../core/i18n/translation/contracts.ts";
import type { MenuTranslation } from "../types/index.ts";

export const bocaditosTranslations = {
  en: {
    title: "Bites",
    sections: {
      combos: {
        title: "Combos",
        items: {
          "large-combo": {
            name: "Large combo",
            description: "4 tequeños, 4 empanadas and 4 chicken pastelitos.",
          },
          "small-combo": {
            name: "Small combo",
            description: "2 tequeños, 2 empanadas and 2 chicken pastelitos.",
          },
          "three-bite-combo": {
            name: "Three-bite combo",
            description: "1 chicken pastelito, 1 tequeño and 1 empanada.",
          },
        },
      },
      portions: {
        title: "Individual portions",
        items: {
          salchipapa: {
            name: "Colombian salchipapa au gratin",
            description: "Regular portion.",
          },
          "tacos-de-carnita": { name: "Carnitas tacos", description: "3 tacos." },
          tequenos: { name: "Tequeños", description: "3 pieces." },
          empanadas: { name: "Empanadas", description: "3 pieces." },
          "chicken-pastelitos": { name: "Chicken pastelitos", description: "3 pieces." },
        },
      },
    },
  },
  es: {
    title: "Bocaditos",
    sections: {
      combos: {
        title: "Combos",
        items: {
          "large-combo": {
            name: "Combo grande",
            description: "4 tequeños, 4 empanadas y 4 pastelitos de pollo.",
          },
          "small-combo": {
            name: "Combo pequeño",
            description: "2 tequeños, 2 empanadas y 2 pastelitos de pollo.",
          },
          "three-bite-combo": {
            name: "Combo de 3 bocaditos",
            description: "1 pastelito de pollo, 1 tequeño y 1 empanada.",
          },
        },
      },
      portions: {
        title: "Porciones",
        items: {
          salchipapa: {
            name: "Salchipapa colombiana gratinada",
            description: "Porción regular.",
          },
          "tacos-de-carnita": { name: "Tacos de carnita", description: "3 tacos." },
          tequenos: { name: "Porción de tequeños", description: "3 unidades." },
          empanadas: { name: "Porción de empanadas", description: "3 unidades." },
          "chicken-pastelitos": {
            name: "Porción de pastelitos de pollo",
            description: "3 unidades.",
          },
        },
      },
    },
  },
  fr: {
    title: "Bouchées",
    sections: {
      combos: {
        title: "Combos",
        items: {
          "large-combo": {
            name: "Grand combo",
            description: "4 tequeños, 4 empanadas et 4 pastelitos au poulet.",
          },
          "small-combo": {
            name: "Petit combo",
            description: "2 tequeños, 2 empanadas et 2 pastelitos au poulet.",
          },
          "three-bite-combo": {
            name: "Combo de 3 bouchées",
            description: "1 pastelito au poulet, 1 tequeño et 1 empanada.",
          },
        },
      },
      portions: {
        title: "Portions individuelles",
        items: {
          salchipapa: {
            name: "Salchipapa colombienne gratinée",
            description: "Portion régulière.",
          },
          "tacos-de-carnita": { name: "Tacos de carnitas", description: "3 tacos." },
          tequenos: { name: "Portion de tequeños", description: "3 pièces." },
          empanadas: { name: "Portion d’empanadas", description: "3 pièces." },
          "chicken-pastelitos": {
            name: "Portion de pastelitos au poulet",
            description: "3 pièces.",
          },
        },
      },
    },
  },
} satisfies LocaleDictionaries<MenuTranslation>;
