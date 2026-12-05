export interface MenuItemRecord {
  id: string;
  price: number;
  pricePending?: true;
  imageId?: MenuDishImageId;
  imageIllustrative?: true;
}

export interface MenuSectionRecord {
  id: string;
  items: readonly MenuItemRecord[];
}

export interface MenuItem extends MenuItemRecord {
  name: string;
  description?: string;
  imageAlt?: string;
}

export interface MenuSection {
  id: string;
  title: string;
  items: MenuItem[];
}

export interface MenuContent {
  title: string;
  description?: string;
  sections: MenuSection[];
}

export interface MenuDefinition {
  sections: readonly MenuSectionRecord[];
}

export const MENU_DISH_IMAGE_IDS = [
  "lomo-saltado-tacos",
  "colombian-empanadas",
  "chicken-chaufa-rice",
  "tiramisu",
  "tres-leches",
  "bocaditos-combo-familiar",
  "bocaditos-combo-navidad",
  "bocaditos-combo-el-ausente",
  "bocaditos-salchipapa",
  "bocaditos-tacos-de-carnita",
  "bocaditos-tequenos",
  "bocaditos-empanadas",
  "bocaditos-pastelitos-de-pollo",
] as const;
export type MenuDishImageId = (typeof MENU_DISH_IMAGE_IDS)[number];
