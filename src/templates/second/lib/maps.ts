import type { GeoPoint } from "@/templates/second/types/contact";

/**
 * Map URL builders.
 *
 * The pin is derived from coordinates (or the address) rather than a frozen
 * query string, so updating a location in the backend actually moves the map.
 */

const DEFAULT_ZOOM = 14;

export function mapEmbedUrl(options: {
  embedUrl?: string;
  coordinates?: GeoPoint;
  address?: string;
  zoom?: number;
}): string {
  // An explicit URL always wins — some deployments use a keyed provider embed.
  if (options.embedUrl) return options.embedUrl;

  const zoom = options.zoom ?? DEFAULT_ZOOM;
  const query = options.coordinates
    ? `${options.coordinates.latitude},${options.coordinates.longitude}`
    : (options.address ?? "");

  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=${zoom}&ie=UTF8&iwloc=&output=embed`;
}

export function mapLinkUrl(options: { mapUrl?: string; coordinates?: GeoPoint; address?: string }): string {
  if (options.mapUrl) return options.mapUrl;

  const query = options.coordinates
    ? `${options.coordinates.latitude},${options.coordinates.longitude}`
    : (options.address ?? "");

  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
