import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ─── Configuration ──────────────────────────────────────────
const DELAY_MS = 1500; // Delay between requests to avoid rate limiting
const DATA_DIR = path.join(__dirname, "../src/data");

// ─── Helper: Search DuckDuckGo for LinkedIn company URL ────
async function findLinkedInSlug(companyName, location) {
  const query = `${companyName} ${location} site:linkedin.com/company`;
  const url = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`;

  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      },
    });

    if (!res.ok) {
      console.warn(`  [!] DuckDuckGo returned ${res.status} for "${companyName}"`);
      return null;
    }

    const html = await res.text();

    // Extract LinkedIn company URLs from the results
    const linkedinRegex = /https?:\/\/(?:www\.)?linkedin\.com\/company\/([a-zA-Z0-9\-]+)/g;
    const matches = [];
    let match;
    while ((match = linkedinRegex.exec(html)) !== null) {
      matches.push(match[1]); // the slug
    }

    if (matches.length === 0) return null;

    // Pick the most common slug (most likely the correct one)
    const slugCounts = {};
    for (const slug of matches) {
      // Skip generic LinkedIn pages
      if (slug === "linkedin" || slug === "company") continue;
      slugCounts[slug] = (slugCounts[slug] || 0) + 1;
    }

    const bestSlug = Object.entries(slugCounts).sort((a, b) => b[1] - a[1])[0];
    if (!bestSlug) return null;

    return `https://www.linkedin.com/company/${bestSlug[0]}`;
  } catch (err) {
    console.warn(`  [✖] Error searching for "${companyName}":`, err.message);
    return null;
  }
}

// ─── Helper: Extract city from address ──────────────────────
function extractCity(address) {
  if (!address) return "";
  const parts = address.split(",").map((p) => p.trim());
  // Try to get the city (usually 2nd to last, before state)
  if (parts.length >= 2) return parts[parts.length - 2];
  return parts[0] || "";
}

// ─── Helper: Read a JS data file and extract company objects ─
function parseCompanyFile(filePath) {
  const content = fs.readFileSync(filePath, "utf-8");
  // Match objects in the array
  const objectRegex = /\{[^}]+\}/g;
  const objects = [];
  let m;
  while ((m = objectRegex.exec(content)) !== null) {
    try {
      // Convert JS object literal to JSON-ish (handle single quotes, trailing commas)
      let objStr = m[0]
        .replace(/(\w+)\s*:/g, '"$1":') // quote keys
        .replace(/'/g, '"') // single to double quotes
        .replace(/,\s*}/g, "}"); // remove trailing commas
      // This is fragile, so we'll use a different approach
    } catch {}
    objects.push({ raw: m[0], index: m.index });
  }
  return { content, objects };
}

// ─── Main: Process all data files ───────────────────────────
async function main() {
  console.log("🔍 LinkedIn Auto-Discovery Script");
  console.log("==================================\n");

  // Collect all companies from all data files
  const dataFiles = [
    { path: path.join(DATA_DIR, "parks/kochi.js"), varName: "kochyCompanies" },
    { path: path.join(DATA_DIR, "parks/technopark.js"), varName: "technoparkCompanies" },
    { path: path.join(DATA_DIR, "parks/koratty.js"), varName: "korattyCompanies" },
    { path: path.join(DATA_DIR, "companies.js"), varName: "cyberparkCompanies" },
    { path: path.join(DATA_DIR, "companies.js"), varName: "kochiOtherCompanies" },
  ];

  let totalFound = 0;
  let totalSkipped = 0;
  let totalMissed = 0;

  for (const fileInfo of dataFiles) {
    console.log(`\n📁 Processing: ${path.basename(fileInfo.path)} (${fileInfo.varName})`);
    console.log("─".repeat(60));

    let content = fs.readFileSync(fileInfo.path, "utf-8");
    let modified = false;

    // Find all company entries that don't have a linkedin field
    // We'll search line by line for entries with { name: "..." ... } that lack linkedin:
    const lines = content.split("\n");
    const newLines = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Check if this line has a company object without linkedin
      if (
        line.includes("name:") &&
        line.includes("type:") &&
        !line.includes("linkedin:")
      ) {
        // Extract company name
        const nameMatch = line.match(/name:\s*"([^"]+)"/);
        const addressMatch = line.match(/address:\s*"([^"]+)"/);

        if (nameMatch) {
          const companyName = nameMatch[1];
          const address = addressMatch ? addressMatch[1] : "";
          const city = extractCity(address);

          console.log(`  🔎 Searching: ${companyName} (${city})...`);

          const linkedinUrl = await findLinkedInSlug(companyName, city);

          if (linkedinUrl) {
            console.log(`  ✅ Found: ${linkedinUrl}`);
            totalFound++;

            // Insert linkedin field before the closing }
            const updatedLine = line.replace(
              /(\s*)\}(,?)$/,
              `, linkedin: "${linkedinUrl}" $1}$2`
            );
            newLines.push(updatedLine);
            modified = true;

            await new Promise((r) => setTimeout(r, DELAY_MS));
            continue;
          } else {
            console.log(`  ❌ Not found`);
            totalMissed++;
          }

          await new Promise((r) => setTimeout(r, DELAY_MS));
        }
      } else if (line.includes("linkedin:")) {
        totalSkipped++;
      }

      newLines.push(line);
    }

    if (modified) {
      fs.writeFileSync(fileInfo.path, newLines.join("\n"), "utf-8");
      console.log(`\n  💾 Saved updates to ${path.basename(fileInfo.path)}`);
    }
  }

  console.log("\n\n✨ LinkedIn Auto-Discovery Complete!");
  console.log("====================================");
  console.log(`  ✅ Found & added: ${totalFound}`);
  console.log(`  ⏭️  Already had LinkedIn: ${totalSkipped}`);
  console.log(`  ❌ Not found: ${totalMissed}`);
  console.log(`\nTip: You can manually add missing ones by finding the company on LinkedIn`);
  console.log(`     and adding linkedin: "https://www.linkedin.com/company/SLUG" to the data.\n`);
}

main();
