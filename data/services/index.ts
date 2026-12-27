import type { ServiceData } from "./types";
import { landscapingService } from "./landscaping";
import { waterLeakService } from "./water-leak";
import { poolLeakService } from "./pool-leak";
import { tankWashingService } from "./tank-washing";
import { waterproofingService } from "./waterproofing";
import { drainCleaningService } from "./drain-cleaning";
import { gypsumService } from "./gypsum";
import { fireLinesService } from "./fire-lines";
import { pestControlService } from "./pest-control";
import { furnitureMovingService } from "./furniture-moving";
import { centralGasService } from "./central-gas";
import { gasLeakService } from "./gas-leak";
import { tankRepairService } from "./tank-repair";
import { ovenCleaningService } from "./oven-cleaning";
import { pipeInsulationService } from "./pipe-insulation";
import { roofInsulationService } from "./roof-insulation";
import { tankInsulationService } from "./tank-insulation";

export { SITE_URL } from "@/config/site";
export const SERVICE_PHONE_DISPLAY = "055 118 4634";
export const SERVICE_PHONE_E164 = "+966551184634";
export const SERVICE_WHATSAPP_NUMBER = "966551184634";

export const SERVICES_LIST: ServiceData[] = [
  landscapingService,
  waterLeakService,
  poolLeakService,
  tankWashingService,
  waterproofingService,
  drainCleaningService,
  gypsumService,
  fireLinesService,
  pestControlService,
  furnitureMovingService,
  centralGasService,
  gasLeakService,
  tankRepairService,
  ovenCleaningService,
  pipeInsulationService,
  roofInsulationService,
  tankInsulationService,
];

export function buildServiceWhatsAppUrl(
  message: string,
  number: string = SERVICE_WHATSAPP_NUMBER
): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(
    message
  )}`;
}

export function getServiceBySlug(slug: string): ServiceData | undefined {
  const decoded = decodeURIComponent(slug);
  return SERVICES_LIST.find(
    (service) => service.slug === decoded || service.slug === slug
  );
}

export function getRelatedServices(service: ServiceData): ServiceData[] {
  const bySlug = service.relatedSlugs
    .map((slug) => SERVICES_LIST.find((item) => item.slug === slug))
    .filter((item): item is ServiceData => Boolean(item));

  const fallback = SERVICES_LIST.filter(
    (item) =>
      item.slug !== service.slug &&
      !bySlug.some((existing) => existing.slug === item.slug)
  );

  return [...bySlug, ...fallback].slice(0, 3);
}

export function getAllServiceSlugs(): string[] {
  return SERVICES_LIST.map((service) => service.slug);
}