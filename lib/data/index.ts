export { vendorData } from "./vendors";
export { mapModsData } from "./map-mods";
export { modifierData } from "./modifiers";

import type { Category, CategoryId } from "@/types";
import { vendorData } from "./vendors";
import { mapModsData } from "./map-mods";
import { modifierData } from "./modifiers";

export const categories: Record<CategoryId, Category> = {
  vendor: vendorData,
  "map-mods": mapModsData,
  modifiers: modifierData,
};
