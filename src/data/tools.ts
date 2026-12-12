import { TOOLS_PART_1, type AutomotiveTool } from './toolsPart1';
import { TOOLS_PART_2 } from './toolsPart2';

export type { AutomotiveTool, ToolExample, ToolFAQ, ToolInputExplanation } from './toolsPart1';

export const TOOLS: AutomotiveTool[] = [...TOOLS_PART_1, ...TOOLS_PART_2];

export function getPublishedTools(): AutomotiveTool[] {
  return TOOLS.filter((tool) => tool.published);
}

export function getToolBySlug(slug: string): AutomotiveTool | undefined {
  return TOOLS.find((tool) => tool.slug === slug);
}

export function getToolsByCategorySlug(categorySlug: string): AutomotiveTool[] {
  return getPublishedTools().filter((tool) => tool.categorySlugs.includes(categorySlug));
}

export function getFeaturedTools(): AutomotiveTool[] {
  return getPublishedTools().filter((tool) => tool.featured);
}

export function getPopularTools(): AutomotiveTool[] {
  return getPublishedTools().filter((tool) => tool.popular);
}

export function getRecentlyAddedTools(): AutomotiveTool[] {
  return getPublishedTools().filter((tool) => tool.recentlyAdded);
}

export function searchTools(
  query: string,
  options?: { categorySlug?: string; vehicleType?: string }
): AutomotiveTool[] {
  const q = query.trim().toLowerCase();
  return getPublishedTools().filter((tool) => {
    if (options?.categorySlug && options.categorySlug !== 'all') {
      if (!tool.categorySlugs.includes(options.categorySlug)) return false;
    }
    if (options?.vehicleType && options.vehicleType !== 'all') {
      if (!tool.vehicleTypes.some((v) => v.toLowerCase() === options.vehicleType!.toLowerCase())) {
        return false;
      }
    }
    if (!q) return true;
    const haystack = [
      tool.name,
      tool.shortDescription,
      tool.categoryLabel,
      ...tool.categorySlugs,
      ...tool.vehicleTypes,
      ...tool.keywords,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}
