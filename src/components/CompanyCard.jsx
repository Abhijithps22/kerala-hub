import "./CompanyCard.css";

const typeLabels = {
  it: "IT Services",
  software: "Software",
  consulting: "Consulting",
  company: "Company",
  coworking: "Coworking",
  office: "Office",
};

const typeColors = {
  it: "#818cf8",
  software: "#34d399",
  consulting: "#fbbf24",
  coworking: "#f472b6",
  company: "#60a5fa",
  office: "#a78bfa",
};

export default function CompanyCard({ company, isActive, onClick }) {
  const label = typeLabels[company.type] || "Company";
  const dotColor = typeColors[company.type] || "#60a5fa";
  const dist = company._distance;

  return (
    <div className={`company-card ${isActive ? "active" : ""}`} onClick={onClick}>
      {/* Row 1: Avatar + Name + Distance */}
      <div className="card-row-top">
        <div className="card-avatar" style={{ background: `linear-gradient(135deg, ${dotColor}, ${dotColor}88)` }}>
          {company.name.slice(0, 2).toUpperCase()}
        </div>
        <div className="card-main">
          <h3 className="card-name">{company.name}</h3>
          <div className="card-meta-row">
            <span className="card-type" style={{ color: dotColor }}>
              <span className="type-dot" style={{ background: dotColor }} />
              {label}
            </span>
            {dist != null && (
              <span className="card-dist">
                {dist < 1 ? `${(dist * 1000).toFixed(0)}m` : `${dist.toFixed(1)}km`}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Row 2: Address */}
      {company.address && (
        <p className="card-address">📍 {company.address}</p>
      )}

      {/* Row 3: Website & Jobs */}
      <div className="card-actions">
        {company.website && (
          <a
            className="card-link website"
            href={company.website}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
          >
            🌐 Website
          </a>
        )}
        <a
          className="card-link jobs"
          href={
            company.linkedin
              ? company.linkedin.includes("/company/") && !company.linkedin.endsWith("/jobs/")
                ? `${company.linkedin.replace(/\/$/, "")}/jobs/`
                : company.linkedin
              : `https://www.linkedin.com/search/results/all/?keywords=${encodeURIComponent(company.name + " " + (company.address?.split(",").slice(-2, -1)[0]?.trim() || ""))}&origin=TYPEAHEAD_HISTORY&spellCorrectionEnabled=true`
          }
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
        >
          <svg className="linkedin-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
          </svg>
          Look Jobs
        </a>
      </div>
    </div>


  );
}
