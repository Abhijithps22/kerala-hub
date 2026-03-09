import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const OVERPASS_URL = "https://overpass-api.de/api/interpreter";

// Predefined hubs to scrape data for
const HUBS = [
  { name: "Kochi", lat: 10.0095, lng: 76.3610, radiusKm: 25 },
  { name: "Trivandrum", lat: 8.5566, lng: 76.8816, radiusKm: 20 },
  { name: "Kozhikode", lat: 11.2473, lng: 75.8362, radiusKm: 15 },
  { name: "Koratty", lat: 10.2220, lng: 76.3295, radiusKm: 15 },
];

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

async function fetchHubData(hub) {
  const radiusM = hub.radiusKm * 1000;
  console.log(`[Scrape] Fetching companies for ${hub.name}...`);
  
  const query = `
    [out:json][timeout:25];
    (
      node["office"~"it|software|company|coworking|consulting|technology|tech"](around:${radiusM},${hub.lat},${hub.lng});
      node["office"]["name"](around:${radiusM},${hub.lat},${hub.lng});
      way["office"~"it|software|company|coworking|consulting|technology|tech"](around:${radiusM},${hub.lat},${hub.lng});
      way["office"]["name"](around:${radiusM},${hub.lat},${hub.lng});
      node["amenity"="coworking_space"](around:${radiusM},${hub.lat},${hub.lng});
      node["building"="office"]["name"](around:${radiusM},${hub.lat},${hub.lng});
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
      console.warn(`[!] Error from Overpass for ${hub.name}:`, data.remark);
      return [];
    }

    const companies = [];
    for (const el of data.elements) {
      const name = el.tags?.name;
      if (!name) continue;

      const elLat = el.lat ?? el.center?.lat;
      const elLng = el.lon ?? el.center?.lon;
      if (!elLat || !elLng) continue;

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
        source: "scraped",
      });
    }

    console.log(`[✔] ${hub.name}: Found ${companies.length} companies.`);
    return companies;
  } catch (err) {
    console.warn(`[✖] Failed to fetch ${hub.name}:`, err.message);
    return [];
  }
}

async function runScraper() {
  console.log("Starting data scrape for all IT hubs...");
  let allCompanies = [];
  
  for (const hub of HUBS) {
    const data = await fetchHubData(hub);
    allCompanies = allCompanies.concat(data);
    // Add a small delay to respect Overpass rate limits
    await new Promise(resolve => setTimeout(resolve, 2000));
  }

  // Deduplicate by ID
  const uniqueCompanies = [];
  const seenIds = new Set();
  for (const c of allCompanies) {
    if (!seenIds.has(c.id)) {
      seenIds.add(c.id);
      uniqueCompanies.push(c);
    }
  }

  // Deduplicate by Name (rough)
  const finalCompanies = [];
  const seenNames = new Set();
  for (const c of uniqueCompanies) {
    const nameKey = c.name.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!seenNames.has(nameKey)) {
      seenNames.add(nameKey);
      finalCompanies.push(c);
    }
  }

  console.log(`\nScrape complete! Total unique companies: ${finalCompanies.length}`);

  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const outPath = path.join(__dirname, "../src/data/liveCompanies.json");
  
  fs.writeFileSync(outPath, JSON.stringify(finalCompanies, null, 2), "utf-8");
  console.log(`Saved output to ${outPath}\n`);
  console.log("To setup cron, add a cron job running: `npm run cron:scrape` periodically.");
}

runScraper();
