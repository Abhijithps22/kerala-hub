/**
 * IT Company Locator — Complete Company Database
 *
 * Data sources:
 * - Cyberpark Kozhikode: Scraped from cyberparks.in/listings (72 companies)
 * - Infopark Kochi: From infopark.in, Wikipedia, JustDial (71 companies)
 * - Infopark Koratty: From infopark.in, Scribd, web directories (44 companies)
 * - Technopark TVM: From technopark.in, Wikipedia, JustDial (36 companies)
 * - Kochi (Palarivattom/Edappally): Manually verified
 * - Other Indian IT hubs: Bengaluru, Chennai, Hyderabad, Pune etc.
 */

import kochyCompanies from "./parks/kochi";
import korattyCompanies from "./parks/koratty";
import technoparkCompanies from "./parks/technopark";

// ============================================================
// CYBERPARK KOZHIKODE — Complete list from cyberparks.in (72 companies)
// ============================================================
const cyberparkCompanies = [
  { name: "GJ Global IT Ventures", type: "software", address: "Unit 31, Sahya Building, Cyberpark, Palazhi, Kozhikode 673016", website: "https://www.gjglobalsoft.com", linkedin: "https://www.linkedin.com/company/gjglobalsoft" },
  { name: "Veuz Concepts Pvt Ltd", type: "software", address: "Sahya Building, Cyberpark, Nellikkode, Kozhikode 673016", website: "https://www.veuzconcepts.com", linkedin: "https://www.linkedin.com/company/veuzconcepts" },
  { name: "Medaura Infotech Pvt Ltd", type: "software", address: "SBC Unit-12, Sahya Building, Cyberpark, Kozhikode 673014", website: null },
  { name: "Pfactorial Technologies Pvt Ltd", type: "software", address: "B14, Sahya Building, Cyberpark, Kozhikode 673014", website: null },
  { name: "Artifitia Solutions LLP", type: "software", address: "Unit 26, Cyberpark, Kozhikode 673014", website: null },
  { name: "Platinum Ace Backend Solutions LLP", type: "software", address: "B1, Sahya Building, Cyberpark SEZ, Kozhikode 673016", website: null },
  { name: "Mechanfo Intellect Pvt Ltd", type: "software", address: "Unit 16, Sahya Building, Cyberpark, Kozhikode 673014", website: null },
  { name: "Cronus Steel Detailing Pvt Ltd", type: "software", address: "UB-18, Sahya Building, Cyberpark, Kozhikode 673014", website: null },
  { name: "LRG International Pvt Ltd", type: "software", address: "Unit 15, Sahya Building, Cyberpark, Kozhikode 673014", website: null },
  { name: "Codesap Technologies LLP", type: "software", address: "Unit 10, Sahya Building, Cyberpark, Kozhikode 673014", website: null },
  { name: "International TXG Pvt Ltd", type: "software", address: "Unit 6, Sahya Building, Cyberpark, Kozhikode", website: null },
  { name: "Lithos Technosoft Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "eSynergy Technologies Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "MYM Infotech LLP", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Welkinwits Technologies LLP", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Lenok Solutions", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Edumpus Portal LLP", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "VIKN Codes", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "BPract", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Gritstone Technologies LLP", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Mentor Performance", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Wattlecorp Cybersecurity Labs LLP", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Midnay Tech Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Keype Systems Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Freston Analytics Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Mojgenie IT Solutions Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Cadmus Engineering Services Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Getlead Analytics Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Soxo", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Doctosmart", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Tigabits Technologies LLP", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Analystor Technologies", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Globit Business Solutions Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "IOCOD Infotech Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Coddle Technologies Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "D4 Integrated Security Solutions LLP", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Fantacode Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Loudchilli", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Protected Harbor Technology Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Codilar Technologies Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Luzia Lab LLP", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "LeEYE-T Techno Hub LLP", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Sapling Creations Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "MKM Info Solutions Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "M2H Infotech LLP", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Logiqdreams LLP", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "YouGotaGift Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "ERE Business Solutions Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Techlogica IT DT Solutions", type: "it", address: "Cyberpark, Kozhikode", website: null },
  { name: "CodeAce IT Solutions LLP", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "ioNob Innovations LLP", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Zennode Technologies LLP", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Pixbit Solutions Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Lilac Infotech Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Odox Soft Hub LLP", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Eljo Services Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Technaureus Info Solutions Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Axel Technologies Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "John & Smith Solutions Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Turnipseed Accounting Pvt Ltd", type: "consulting", address: "Cyberpark, Kozhikode", website: null },
  { name: "Abana Technology Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Zoondia", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Timesworld Media & Technology", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "IPIX Tech Services Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Ontash India Technologies Pvt Ltd", type: "it", address: "Cyberpark, Kozhikode", website: null },
  { name: "Zinfog Codelabs Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Yarddiant Weblounge Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Limenzy Technologies Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Infinite Open Source Solutions", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Vinam Solutions Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Logiology Solutions Pvt Ltd", type: "software", address: "Cyberpark, Kozhikode", website: null },
  { name: "Aufait Technologies (Kozhikode)", type: "software", address: "Cyberpark, Kozhikode", website: "https://www.aufaittech.com" },
];

// Cyberpark center coords (11.247, 75.836)
const CP = { lat: 11.247, lng: 75.836 };
cyberparkCompanies.forEach((c, i) => {
  c.lat = CP.lat + (Math.sin(i * 0.5) * 0.002 * (1 + (i % 6) * 0.12));
  c.lng = CP.lng + (Math.cos(i * 0.5) * 0.002 * (1 + (i % 6) * 0.12));
  c.state = "Kerala";
  c.park = "Cyberpark";
});

// ============================================================
// KOCHI — PALARIVATTOM / EDAPPALLY / OTHERS
// ============================================================
const kochiOtherCompanies = [
  { name: "Bridge Global Software Solutions", lat: 10.0012, lng: 76.3075, type: "software", address: "Edappally Tripunithura Road, Padivattom, Kochi 682024", website: "https://www.bridge-global.com", state: "Kerala", park: "Kochi", linkedin: "https://www.linkedin.com/company/bridge-global-it-solutions" },
  { name: "Synctric Technology Pvt Ltd", lat: 9.9876, lng: 76.3005, type: "software", address: "Q1 Mall, Palarivattom, Kochi, Kerala", website: "https://synctric.io", state: "Kerala", park: "Kochi", linkedin: "https://www.linkedin.com/company/synctricpvt" },

  { name: "Ernst & Young (EY) Kochi", lat: 9.9833, lng: 76.2833, type: "consulting", address: "Palarivattom, Kochi, Kerala", website: "https://www.ey.com", state: "Kerala", park: "Kochi" },
  { name: "KeyValue Software Systems", lat: 9.9900, lng: 76.3090, type: "software", address: "Palarivattom, Kochi, Kerala", website: "https://www.keyvalue.systems", state: "Kerala", park: "Kochi" },
  { name: "Flytbase", lat: 9.9920, lng: 76.3050, type: "software", address: "Edappally, Kochi, Kerala", website: "https://www.flytbase.com", state: "Kerala", park: "Kochi" },
  { name: "SolvedPuzzle Technologies", lat: 9.9910, lng: 76.3040, type: "software", address: "Palarivattom, Kochi, Kerala", website: null, state: "Kerala", park: "Kochi" },
];

// ============================================================
// OTHER INDIAN IT HUBS
// ============================================================
const otherCompanies = [
  // Bengaluru
  { name: "Infosys Bengaluru", lat: 12.8469, lng: 77.6603, type: "it", address: "Electronics City, Bengaluru", website: "https://www.infosys.com", state: "Karnataka", park: "Electronics City" },
  { name: "Wipro Bengaluru", lat: 12.9081, lng: 77.6856, type: "it", address: "Sarjapur Road, Bengaluru", website: "https://www.wipro.com", state: "Karnataka", park: "Bengaluru" },
  { name: "Google Bengaluru", lat: 12.9889, lng: 77.6944, type: "software", address: "Bagmane Constellation, Bengaluru", website: "https://www.google.com", state: "Karnataka", park: "Bengaluru" },
  { name: "Microsoft Bengaluru", lat: 12.9722, lng: 77.6398, type: "software", address: "Lavelle Road, Bengaluru", website: "https://www.microsoft.com", state: "Karnataka", park: "Bengaluru" },
  { name: "Amazon Bengaluru", lat: 12.9767, lng: 77.6368, type: "software", address: "World Trade Center, Bengaluru", website: "https://www.amazon.com", state: "Karnataka", park: "Bengaluru" },
  { name: "Flipkart", lat: 12.9279, lng: 77.6271, type: "software", address: "Embassy Tech Village, Bengaluru", website: "https://www.flipkart.com", state: "Karnataka", park: "Bengaluru" },
  { name: "Razorpay", lat: 12.9165, lng: 77.6101, type: "software", address: "Hosur Road, Bengaluru", website: "https://razorpay.com", state: "Karnataka", park: "Bengaluru" },
  // Chennai
  { name: "Zoho Corporation", lat: 12.8325, lng: 80.0482, type: "software", address: "Estancia IT Park, Chennai", website: "https://www.zoho.com", state: "Tamil Nadu", park: "Chennai" },
  { name: "Freshworks", lat: 12.9862, lng: 80.2428, type: "software", address: "Taramani, Chennai", website: "https://www.freshworks.com", state: "Tamil Nadu", park: "Chennai" },
  { name: "TCS Chennai", lat: 12.8363, lng: 80.2159, type: "it", address: "Sholinganallur, Chennai", website: "https://www.tcs.com", state: "Tamil Nadu", park: "Chennai" },
  // Hyderabad
  { name: "Microsoft Hyderabad", lat: 17.4270, lng: 78.3432, type: "software", address: "HITEC City, Hyderabad", website: "https://www.microsoft.com", state: "Telangana", park: "HITEC City" },
  { name: "Google Hyderabad", lat: 17.4275, lng: 78.3430, type: "software", address: "Gachibowli, Hyderabad", website: "https://www.google.com", state: "Telangana", park: "HITEC City" },
  { name: "Amazon Hyderabad", lat: 17.4265, lng: 78.3438, type: "software", address: "Nanakramguda, Hyderabad", website: "https://www.amazon.com", state: "Telangana", park: "HITEC City" },
  // Pune
  { name: "Infosys Pune", lat: 18.5916, lng: 73.7401, type: "it", address: "Hinjewadi Phase 1, Pune", website: "https://www.infosys.com", state: "Maharashtra", park: "Hinjewadi" },
  { name: "Persistent Systems", lat: 18.5326, lng: 73.8350, type: "software", address: "Senapati Bapat Road, Pune", website: "https://www.persistent.com", state: "Maharashtra", park: "Pune" },
  // Noida
  { name: "HCL Technologies Noida", lat: 28.5826, lng: 77.3292, type: "it", address: "Sector 126, Noida", website: "https://www.hcltech.com", state: "Uttar Pradesh", park: "Noida" },
  { name: "Paytm", lat: 28.5834, lng: 77.3259, type: "software", address: "Sector 136, Noida", website: "https://www.paytm.com", state: "Uttar Pradesh", park: "Noida" },
];

// Merge everything
const allCompanies = [
  ...cyberparkCompanies,
  ...kochyCompanies,
  ...korattyCompanies,
  ...technoparkCompanies,
  ...kochiOtherCompanies,
  ...otherCompanies,
];

// Generate unique IDs
allCompanies.forEach((c, i) => {
  c.id = `company-${i}`;
});

export default allCompanies;
