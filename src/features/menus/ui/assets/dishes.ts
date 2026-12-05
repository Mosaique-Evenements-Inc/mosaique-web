import type { ImageMetadata } from "astro";
import tacos from "@/assets/images/menus/alfajores-fleur/tacos-de-lomo-saltado.jpeg";
import empanadas from "@/assets/images/menus/alfajores-fleur/empanadas-colombianas.jpeg";
import rice from "@/assets/images/menus/alfajores-fleur/arroz-chaufa-de-pollo.jpeg";
import tiramisu from "@/assets/images/menus/alfajores-fleur/tiramisu-illustration.webp";
import tresLeches from "@/assets/images/menus/alfajores-fleur/tres-leches-illustration.webp";
import comboFamiliar from "@/assets/images/menus/bocaditos/combo-familiar.webp";
import comboNavidad from "@/assets/images/menus/bocaditos/combo-navidad.webp";
import comboElAusente from "@/assets/images/menus/bocaditos/combo-el-ausente.webp";
import salchipapa from "@/assets/images/menus/bocaditos/salchipapa.webp";
import carnitasTacos from "@/assets/images/menus/bocaditos/tacos-de-carnita.webp";
import tequenos from "@/assets/images/menus/bocaditos/tequenos.webp";
import bocaditosEmpanadas from "@/assets/images/menus/bocaditos/empanadas.webp";
import chickenPastelitos from "@/assets/images/menus/bocaditos/pastelitos-de-pollo.webp";
import type { MenuDishImageId } from "../../types";

export const menuDishImages = {
  "lomo-saltado-tacos": tacos,
  "colombian-empanadas": empanadas,
  "chicken-chaufa-rice": rice,
  tiramisu,
  "tres-leches": tresLeches,
  "bocaditos-combo-familiar": comboFamiliar,
  "bocaditos-combo-navidad": comboNavidad,
  "bocaditos-combo-el-ausente": comboElAusente,
  "bocaditos-salchipapa": salchipapa,
  "bocaditos-tacos-de-carnita": carnitasTacos,
  "bocaditos-tequenos": tequenos,
  "bocaditos-empanadas": bocaditosEmpanadas,
  "bocaditos-pastelitos-de-pollo": chickenPastelitos,
} satisfies Record<MenuDishImageId, ImageMetadata>;
