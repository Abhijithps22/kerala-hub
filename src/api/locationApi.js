const OVERPASS_URL = "https://overpass-api.de/api/interpreter";

/**
 * Fetch IT / software / tech companies near a lat/lng within radiusKm.
 * Uses Overpass API (OpenStreetMap data) — returns live, real-world data.
 */
export async function fetchNearbyCompanies(lat, lng, radiusKm = 15) {
  const radiusM = radiusKm * 1000;

  const query = `
    [out:json][timeout:20];
    (
      node["office"~"it|software|company|coworking|consulting|technology|tech"](around:${radiusM},${lat},${lng});
      node["office"]["name"](around:${radiusM},${lat},${lng});
      way["office"~"it|software|company|coworking|consulting|technology|tech"](around:${radiusM},${lat},${lng});
      way["office"]["name"](around:${radiusM},${lat},${lng});
      node["amenity"="coworking_space"](around:${radiusM},${lat},${lng});
      node["building"="office"]["name"](around:${radiusM},${lat},${lng});
    );
    out center body;
  `;

  try {
    const res = await fetch(OVERPASS_URL, {
      method: "POST",
      body: "data=" + encodeURIComponent(query),
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });

    if (!res.ok) throw new Error(`Overpass returned ${res.status}`);
    const data = await res.json();

    if (data.remark && data.remark.includes("error")) {
      console.warn("Overpass returned an error:", data.remark);
      return [];
    }

    const seen = new Set();
    const companies = [];

    for (const el of data.elements) {
      const name = el.tags?.name;
      if (!name) continue;

      const elLat = el.lat ?? el.center?.lat;
      const elLng = el.lon ?? el.center?.lon;
      if (!elLat || !elLng) continue;

      const key = name.toLowerCase().trim();
      if (seen.has(key)) continue;
      seen.add(key);

      companies.push({
        id: `osm-${el.id}`,
        name,
        lat: elLat,
        lng: elLng,
        type: mapType(el.tags),
        address: buildAddress(el.tags),
        website: el.tags?.website || el.tags?.["contact:website"] || null,
        phone: el.tags?.phone || el.tags?.["contact:phone"] || null,
        description: el.tags?.description || null,
        source: "live",
      });
    }

    return companies;
  } catch (err) {
    console.warn("Overpass API request failed:", err.message);
    return [];
  }
}

function mapType(tags) {
  if (!tags) return "company";
  const office = tags.office || "";
  const amenity = tags.amenity || "";
  if (amenity === "coworking_space") return "coworking";
  if (office.includes("it") || office.includes("tech")) return "it";
  if (office.includes("software")) return "software";
  if (office.includes("consulting")) return "consulting";
  if (office.includes("coworking")) return "coworking";
  return "company";
}

function buildAddress(tags) {
  if (!tags) return "";
  const parts = [
    tags["addr:housenumber"],
    tags["addr:street"],
    tags["addr:city"],
    tags["addr:state"],
    tags["addr:postcode"],
  ].filter(Boolean);
  return parts.join(", ") || tags["addr:full"] || "";
}

/**
 * Haversine distance in km
 */
export function getDistanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
