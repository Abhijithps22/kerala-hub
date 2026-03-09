// Infopark Kochi (Kakkanad) — from infopark.in, Wikipedia, JustDial, and blog directories
const kochyCompanies = [
  // Major companies
  { name: "TCS Kochi", type: "it", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.tcs.com", linkedin: "https://www.linkedin.com/company/tata-consultancy-services" },
  { name: "Infosys Kochi", type: "it", address: "Infopark SEZ, Kakkanad, Kochi, Kerala", website: "https://www.infosys.com", linkedin: "https://www.linkedin.com/company/infosys" },
  { name: "UST Global", type: "software", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.ust.com", linkedin: "https://www.linkedin.com/company/ust-global" },
  { name: "Wipro Technologies Kochi", type: "it", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.wipro.com", linkedin: "https://www.linkedin.com/company/wipro" },
  { name: "HCL Technologies Kochi", type: "it", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.hcltech.com", linkedin: "https://www.linkedin.com/company/hcltech" },
  { name: "Tech Mahindra Kochi", type: "it", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.techmahindra.com", linkedin: "https://www.linkedin.com/company/tech-mahindra" },
  { name: "LTIMindtree Kochi", type: "it", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.ltimindtree.com", linkedin: "https://www.linkedin.com/company/ltimindtree" },
  { name: "IBM Kochi", type: "it", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.ibm.com", linkedin: "https://www.linkedin.com/company/ibm" },
  { name: "Cognizant Kochi", type: "consulting", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.cognizant.com", linkedin: "https://www.linkedin.com/company/cognizant" },
  { name: "KPMG Kochi", type: "consulting", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.kpmg.com", linkedin: "https://www.linkedin.com/company/kpmg" },
  { name: "Ernst & Young Kochi", type: "consulting", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.ey.com", linkedin: "https://www.linkedin.com/company/ernstandyoung" },
  { name: "IQVIA Kochi", type: "it", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.iqvia.com", linkedin: "https://www.linkedin.com/company/iqvia" },
  { name: "Xerox India Kochi", type: "it", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.xerox.com", linkedin: "https://www.linkedin.com/company/xerox" },
  { name: "IBS Software Kochi", type: "software", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.ibsplc.com", linkedin: "https://www.linkedin.com/company/ibssoftware" },
  { name: "Suntec Business Solutions", type: "software", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.suntecgroup.com", linkedin: "https://www.linkedin.com/company/suntec-business-solutions" },
  { name: "QBurst Technologies", type: "software", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.qburst.com", linkedin: "https://www.linkedin.com/company/qburst" },
  { name: "NeST Digital", type: "it", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.nestgroup.net", linkedin: "https://www.linkedin.com/company/nest-group" },
  { name: "ThinkPalm Technologies", type: "software", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.thinkpalm.com", linkedin: "https://www.linkedin.com/company/thinkpalm-technologies-pvt-ltd" },
  { name: "Envestnet Yodlee", type: "software", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.yodlee.com", linkedin: "https://www.linkedin.com/company/yodlee" },
  { name: "Invesco India", type: "it", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.invesco.com", linkedin: "https://www.linkedin.com/company/invesco" },
  { name: "EXL Service", type: "consulting", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.exlservice.com", linkedin: "https://www.linkedin.com/company/exl-service" },
  { name: "Hubbell India", type: "it", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.hubbell.com", linkedin: "https://www.linkedin.com/company/hubbell" },
  { name: "Alight Solutions", type: "consulting", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.alight.com", linkedin: "https://www.linkedin.com/company/aabornelogic" },
  { name: "Nielsen Kochi", type: "consulting", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.nielsen.com", linkedin: "https://www.linkedin.com/company/nielsen" },
  { name: "Geodis India", type: "it", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.geodis.com", linkedin: "https://www.linkedin.com/company/geodis" },
  { name: "Conduent Kochi", type: "it", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.conduent.com", linkedin: "https://www.linkedin.com/company/conduent" },
  { name: "NOV Inc Kochi", type: "it", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.nov.com", linkedin: "https://www.linkedin.com/company/nov" },
  // Mid-size companies
  { name: "ClaySys Technologies", type: "software", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.claysys.com", linkedin: "https://www.linkedin.com/company/claysys-technologies" },
  { name: "Experion Technologies", type: "software", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.experionglobal.com", linkedin: "https://www.linkedin.com/company/experion-technologies" },
  { name: "Fingent", type: "software", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.fingent.com", linkedin: "https://www.linkedin.com/company/fingent" },
  { name: "Gadgeon Smart Systems", type: "software", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.gadgeon.com", linkedin: "https://www.linkedin.com/company/gadgeon-systems" },
  { name: "Litmus7 Systems Consulting", type: "consulting", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.litmus7.com", linkedin: "https://www.linkedin.com/company/litmus7" },
  { name: "Speridian Technologies", type: "it", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.speridian.com", linkedin: "https://www.linkedin.com/company/speridian-technologies" },
  { name: "Cubet Techno Labs", type: "software", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://cubettech.com", linkedin: "https://www.linkedin.com/company/cubet-techno-labs" },
  { name: "Travancore Analytics", type: "software", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.travancoreanalytics.com", linkedin: "https://www.linkedin.com/company/travancore-analytics" },
  { name: "KOTT Software", type: "software", address: "Infopark, Kakkanad, Kochi, Kerala", website: null },
  { name: "Allianz Technology Kochi", type: "software", address: "Infopark, Kakkanad, Kochi, Kerala", website: "https://www.allianz.com", linkedin: "https://www.linkedin.com/company/allianz-india" },
  // Smaller / startup companies from directories
  { name: "9Commerce Technologies", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "Aabasoft Technologies", type: "software", address: "Infopark, Kakkanad, Kochi", website: null, linkedin: "https://www.linkedin.com/company/aabasoft-technologies" },
  { name: "Accelray Technologies Pvt Ltd", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "Acube Innovations", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "Adesso India Pvt Ltd", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "Advenser Engineering Services", type: "software", address: "Infopark, Kakkanad, Kochi", website: null, linkedin: "https://www.linkedin.com/company/advenser-engineering-services" },
  { name: "AFI Technologies Pvt Ltd", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "Airo Global Software Pvt Ltd", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "ALTOS Technologies", type: "software", address: "Infopark, Kakkanad, Kochi", website: null, linkedin: "https://www.linkedin.com/company/altos-technologies-kochi" },
  { name: "Art Technology and Software", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "Asterisks Softwares Pvt Ltd", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "BestDoc Technology Pvt Ltd", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "Cabot Technology Solutions", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "Calpine Technologies Pvt Ltd", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "Cavli Wireless", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "CCS Technologies (P) Ltd", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "Codework Solutions (P) Ltd", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "CoolMinds Technologies Pvt Ltd", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "Dimensions Cybertech", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "Exor India Pvt Ltd", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "IDSi Technologies India Pvt Ltd", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "Ignitho Technologies", type: "software", address: "Infopark, Kakkanad, Kochi", website: null, linkedin: "https://www.linkedin.com/company/ignitho" },
  { name: "Indigo Concepts Pvt Ltd", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "iNFOX Technologies", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "Lulu Innovation Hub", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "Vanilla Networks Pvt Ltd", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "Techware Lab Pvt Ltd", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "Veeble SoftTech (P) Ltd", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "SEIDOR Opentrends India", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "Inspirisys Solutions Ltd", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "Cloudium Software Pvt Ltd", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "Applied Payments Technology", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "Amplitude Software Systems", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "CodeDesign Technologies", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
  { name: "Cognicor Technologies", type: "software", address: "Infopark, Kakkanad, Kochi", website: null },
];

// Assign coordinates around Infopark Kochi center (10.009, 76.361)
const CENTER = { lat: 10.009, lng: 76.361 };
kochyCompanies.forEach((c, i) => {
  c.lat = CENTER.lat + (Math.sin(i * 0.5) * 0.003 * (1 + (i % 7) * 0.15));
  c.lng = CENTER.lng + (Math.cos(i * 0.5) * 0.003 * (1 + (i % 7) * 0.15));
  c.state = "Kerala";
  c.park = "Infopark Kochi";
});

export default kochyCompanies;
