import type { BranchData } from "./types";
import { jizanInsulationBranch } from "./jizan-insulation";
import { jizanDrainBranch } from "./jizan-drain";
import { jizanLeakBranch } from "./jizan-leak";

export const BRANCHES_LIST: BranchData[] = [
  jizanLeakBranch,
  jizanInsulationBranch,
  jizanDrainBranch,
];

export function getBranchBySlug(slug: string): BranchData | undefined {
  const decoded = decodeURIComponent(slug);
  return BRANCHES_LIST.find(
    (branch) => branch.slug === decoded || branch.slug === slug
  );
}

export function getRelatedBranches(branch: BranchData): BranchData[] {
  const bySlug = branch.relatedSlugs
    .map((slug) => BRANCHES_LIST.find((item) => item.slug === slug))
    .filter((item): item is BranchData => Boolean(item));

  const fallback = BRANCHES_LIST.filter(
    (item) =>
      item.slug !== branch.slug &&
      !bySlug.some((existing) => existing.slug === item.slug)
  );

  return [...bySlug, ...fallback].slice(0, 3);
}

export function getAllBranchSlugs(): string[] {
  return BRANCHES_LIST.map((branch) => branch.slug);
}