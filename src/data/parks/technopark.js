// Technopark Trivandrum — from Wikipedia, technopark.in, JustDial, thiruvananthapuramonline
const technoparkCompanies = [
  { name: "TCS Trivandrum", type: "it", address: "Technopark, Trivandrum, Kerala", website: "https://www.tcs.com", linkedin: "https://www.linkedin.com/company/tata-consultancy-services" },
  { name: "Infosys Trivandrum", type: "it", address: "Technopark, Trivandrum, Kerala", website: "https://www.infosys.com", linkedin: "https://www.linkedin.com/company/infosys" },
  { name: "UST Global Trivandrum", type: "software", address: "Technopark, Trivandrum, Kerala", website: "https://www.ust.com", linkedin: "https://www.linkedin.com/company/ust-global" },
  { name: "Oracle Trivandrum", type: "software", address: "Technopark, Trivandrum, Kerala", website: "https://www.oracle.com", linkedin: "https://www.linkedin.com/company/oracle" },
  { name: "IBS Software Trivandrum", type: "software", address: "Technopark, Trivandrum, Kerala", website: "https://www.ibsplc.com", linkedin: "https://www.linkedin.com/company/ibs-software" },
  { name: "Tata Elxsi", type: "it", address: "Technopark, Trivandrum, Kerala", website: "https://www.tataelxsi.com", linkedin: "https://www.linkedin.com/company/tata-elxsi" },
  { name: "Quest Global", type: "it", address: "Technopark, Trivandrum, Kerala", website: "https://www.questglobal.com" },
  { name: "SunTec Business Solutions TVM", type: "software", address: "Technopark, Trivandrum, Kerala", website: "https://www.suntecgroup.com" },
  { name: "Allianz Technology TVM", type: "software", address: "Technopark, Trivandrum, Kerala", website: "https://www.allianz.com", linkedin: "https://www.linkedin.com/company/allianz-india" },
  { name: "Ernst & Young TVM", type: "consulting", address: "Technopark, Trivandrum, Kerala", website: "https://www.ey.com", linkedin: "https://www.linkedin.com/company/ernst-&-young" },
  { name: "Speridian Technologies TVM", type: "it", address: "Technopark, Trivandrum, Kerala", website: "https://www.speridian.com", linkedin: "https://www.linkedin.com/company/speridian-technologies" },
  { name: "Guidehouse India", type: "consulting", address: "Technopark, Trivandrum, Kerala", website: "https://guidehouse.com", linkedin: "https://www.linkedin.com/company/guidehouse" },
  { name: "NeST Group TVM", type: "it", address: "Technopark, Trivandrum, Kerala", website: "https://www.nestgroup.net", linkedin: "https://www.linkedin.com/company/nest-group" },
  { name: "Nissan Digital", type: "software", address: "Technopark, Trivandrum, Kerala", website: null, linkedin: "https://www.linkedin.com/company/nissan-digital" },
  { name: "Finastra TVM", type: "software", address: "Technopark, Trivandrum, Kerala", website: "https://www.finastra.com", linkedin: "https://www.linkedin.com/company/finastra" },
  { name: "H&R Block India", type: "consulting", address: "Technopark, Trivandrum, Kerala", website: "https://www.hrblock.com", linkedin: "https://www.linkedin.com/company/h&r-block-india" },
  { name: "Tech Mahindra TVM", type: "it", address: "Technopark, Trivandrum, Kerala", website: "https://www.techmahindra.com", linkedin: "https://www.linkedin.com/company/tech-mahindra" },
  { name: "Envestnet TVM", type: "software", address: "Technopark, Trivandrum, Kerala", website: "https://www.envestnet.com" },
  { name: "RM Education", type: "software", address: "Technopark, Trivandrum, Kerala", website: null },
  { name: "Toonz Media Group", type: "software", address: "Technopark, Trivandrum, Kerala", website: null },
  { name: "Flytxt", type: "software", address: "Technopark, Trivandrum, Kerala", website: "https://www.flytxt.com" },
  { name: "PIT Solutions", type: "software", address: "Technopark, Trivandrum, Kerala", website: "https://www.pitsolutions.com" },
  { name: "Softnotions Technologies", type: "software", address: "Technopark, Trivandrum, Kerala", website: null },
  { name: "Kawika Technologies", type: "software", address: "Technopark, Trivandrum, Kerala", website: null },
  { name: "Sedai Labs", type: "software", address: "Technopark, Trivandrum, Kerala", website: null },
  { name: "Accentia Technologies", type: "software", address: "Technopark, Trivandrum, Kerala", website: null },
  { name: "Cre8tivebug Software", type: "software", address: "Technopark, Trivandrum, Kerala", website: null },
  { name: "EastEnd HealthCare Solutions", type: "software", address: "Technopark, Trivandrum, Kerala", website: null },
  { name: "EYME Technologies", type: "software", address: "Technopark, Trivandrum, Kerala", website: null },
  { name: "Grid Design Solutions", type: "software", address: "Technopark, Trivandrum, Kerala", website: null },
  { name: "Light Logics Holography", type: "software", address: "Technopark, Trivandrum, Kerala", website: null },
  { name: "Pivotsys Technologies", type: "software", address: "Technopark, Trivandrum, Kerala", website: null },
  { name: "Prapty Data Solutions", type: "software", address: "Technopark, Trivandrum, Kerala", website: null },
  { name: "Onetikk Consultants Pvt Ltd", type: "consulting", address: "Technopark, Trivandrum, Kerala", website: null },
  { name: "Arvension Technologies", type: "software", address: "Technopark, Trivandrum, Kerala", website: null },
  { name: "RickshawSoft Smart Solutions", type: "software", address: "Technopark, Trivandrum, Kerala", website: null },
];

// Assign coords around Technopark center (8.557, 76.881)
const CENTER = { lat: 8.557, lng: 76.881 };
technoparkCompanies.forEach((c, i) => {
  c.lat = CENTER.lat + (Math.sin(i * 0.6) * 0.002 * (1 + (i % 6) * 0.12));
  c.lng = CENTER.lng + (Math.cos(i * 0.6) * 0.002 * (1 + (i % 6) * 0.12));
  c.state = "Kerala";
  c.park = "Technopark";
});

export default technoparkCompanies;
