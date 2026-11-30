import type { TeamMemberData } from "./types";
import { northRiyadhMember } from "./north-riyadh";
import { eastRiyadhMember } from "./east-riyadh";
import { westRiyadhMember } from "./west-riyadh";
import { southRiyadhMember } from "./south-riyadh";
import { outsideRiyadhMember } from "./outside-riyadh";

export const TEAM_MEMBERS: TeamMemberData[] = [
  northRiyadhMember,
  eastRiyadhMember,
  westRiyadhMember,
  southRiyadhMember,
  outsideRiyadhMember,
];

export function getTeamMemberBySlug(slug: string): TeamMemberData | undefined {
  const decoded = decodeURIComponent(slug);
  return TEAM_MEMBERS.find(
    (member) => member.slug === decoded || member.slug === slug
  );
}

export function getRelatedTeamMembers(member: TeamMemberData): TeamMemberData[] {
  const bySlug = member.relatedSlugs
    .map((slug) => TEAM_MEMBERS.find((item) => item.slug === slug))
    .filter((item): item is TeamMemberData => Boolean(item));

  const fallback = TEAM_MEMBERS.filter(
    (item) =>
      item.slug !== member.slug &&
      !bySlug.some((existing) => existing.slug === item.slug)
  );

  return [...bySlug, ...fallback].slice(0, 3);
}

export function getAllTeamSlugs(): string[] {
  return TEAM_MEMBERS.map((member) => member.slug);
}