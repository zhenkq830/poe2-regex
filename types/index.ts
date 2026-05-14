export type CategoryId = "vendor" | "map-mods" | "modifiers";

export interface FilterOption {
  id: string;
  label: string;
  description?: string;
  regex: string;
}

export interface FilterGroup {
  id: string;
  label: string;
  description?: string;
  options: FilterOption[];
}

export interface Category {
  id: CategoryId;
  label: string;
  icon: string;
  groups: FilterGroup[];
}

export interface RegexResult {
  regex: string;
  explanation: string[];
}
