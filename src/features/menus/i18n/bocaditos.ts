import type { LocaleDictionaries } from "../../../core/i18n/translation/contracts.ts";
import type { MenuTranslation } from "../types/index.ts";

export const bocaditosTranslations = {
  en: {
    title: "Noche Velitas",
    description:
      "Pick your favourites from the menu and let one of our servers know. They’re ready to take your order!",
    sections: {
      combos: {
        title: "Combos",
        items: {
          "large-combo": {
            name: "Combo Familiar",
            description: "4 tequeños, 4 empanadas and 4 chicken pastelitos.",
          },
          "small-combo": {
            name: "Combo Navidad",
            description: "2 tequeños, 2 empanadas and 2 chicken pastelitos.",
          },
          "three-bite-combo": {
            name: "Combo El Ausente",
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
    title: "Noche Velitas",
    description:
      "Elige tus favoritos del menú y avísale a uno de nuestros meseros. ¡Están listos para tomar tu pedido!",
    sections: {
      combos: {
        title: "Combos",
        items: {
          "large-combo": {
            name: "Combo Familiar",
            description: "4 tequeños, 4 empanadas y 4 pastelitos de pollo.",
          },
          "small-combo": {
            name: "Combo Navidad",
            description: "2 tequeños, 2 empanadas y 2 pastelitos de pollo.",
          },
          "three-bite-combo": {
            name: "Combo El Ausente",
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
    title: "Noche Velitas",
    description:
      "Choisissez vos coups de cœur dans le menu et faites signe à notre équipe. Nous sommes prêts à prendre votre commande!",
    sections: {
      combos: {
        title: "Combos",
        items: {
          "large-combo": {
            name: "Combo Familiar",
            description: "4 tequeños, 4 empanadas et 4 pastelitos au poulet.",
          },
          "small-combo": {
            name: "Combo Navidad",
            description: "2 tequeños, 2 empanadas et 2 pastelitos au poulet.",
          },
          "three-bite-combo": {
            name: "Combo El Ausente",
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
