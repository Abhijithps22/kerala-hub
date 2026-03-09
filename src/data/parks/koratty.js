// Infopark Koratty — Complete list from infopark.in, Scribd, and web directories
const korattyCompanies = [
  { name: "Webandcrafts", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: "https://www.webandcrafts.com", linkedin: "https://www.linkedin.com/company/webandcrafts" },
  { name: "Feathersoft Info Solutions Pvt Ltd", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "GALTech Technologies Pvt Ltd", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null, linkedin: "https://www.linkedin.com/company/galtech-technologies-pvt-ltd" },
  { name: "Gewan Info Tech Solutions India Pvt Ltd", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Glitz IT Solutions", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Focal ME Design Solutions Pvt Ltd", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Galactico Express Solutions Pvt Ltd", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Grampro Business Services Pvt", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "JK Lucent Pvt Ltd", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Jobin & Jismi Pvt Ltd", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Abyss Technologies", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Amiyon Solutions Pvt Ltd", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Apro IT Solutions Pvt Ltd", type: "it", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Aventus Informatics", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Bluelabs Technology Solutions", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Braddock Infotech Pvt Ltd", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Cent Technologies", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Cereiv Advisory LLP", type: "consulting", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "CloudHouse Technologies Pvt Ltd", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Cocoalabs India Pvt Ltd", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Daskalos Virtual Academy Pvt Ltd", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Dataequinox", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Elemment Facade Pvt Ltd", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Endeion Engineering Services Pvt Ltd", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Essbee Techstrategies Pvt Ltd", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Estro Tech Robotics & Innovations Pvt Ltd", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Exacore IT Solutions Pvt Ltd", type: "it", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Exar Software Research", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Finelab Webservices Pvt Ltd", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "GreenEd Multimedia", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "IGOOZ Technologies Pvt Ltd", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Info Prism Solutions", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "SaNDS Lab", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Sahradaya Tech", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Strands Energy Pvt Ltd", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "StoryBox", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Policy4us Insurance Web Aggregator", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Pepperpot", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Ynot Infosolutions", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Atees Infomedia", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Menora Software", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Hashtag Digitals", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Mecit Infotech Pvt Ltd", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
  { name: "Anvita Tours2Health Pvt Ltd", type: "software", address: "Infopark, Koratty, Thrissur, Kerala", website: null },
];

// Assign coordinates around Koratty Infopark center (10.2215, 76.3295)
const CENTER = { lat: 10.2215, lng: 76.3295 };
korattyCompanies.forEach((c, i) => {
  c.lat = CENTER.lat + (Math.sin(i * 0.7) * 0.001 * (1 + (i % 5) * 0.3));
  c.lng = CENTER.lng + (Math.cos(i * 0.7) * 0.001 * (1 + (i % 5) * 0.3));
  c.state = "Kerala";
  c.park = "Infopark Koratty";
});

export default korattyCompanies;
