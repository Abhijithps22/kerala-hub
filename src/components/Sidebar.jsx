import { useState } from "react";
import CompanyCard from "./CompanyCard";
import "./Sidebar.css";

export default function Sidebar({ companies, activeCompanyId, onCompanyClick, hasLocation }) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCompanies = searchQuery.trim()
    ? companies.filter((c) => {
        const q = searchQuery.toLowerCase();
        return (
          c.name.toLowerCase().includes(q) ||
          (c.address && c.address.toLowerCase().includes(q)) ||
          (c.type && c.type.toLowerCase().includes(q))
        );
      })
    : companies;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2 className="sidebar-title">
          {hasLocation ? "Nearby Tech Hubs" : "A space for your IT dreams ⚡"}
        </h2>
        {hasLocation && (
          <span className="sidebar-count">{filteredCompanies.length} found</span>
        )}
      </div>

      {/* Search bar */}
      {hasLocation && companies.length > 0 && (
        <div className="sidebar-search">
          <svg className="sidebar-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            className="sidebar-search-input"
            placeholder="Search companies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="sidebar-search-clear" onClick={() => setSearchQuery("")}>
              ✕
            </button>
          )}
        </div>
      )}

      <div className="sidebar-list">
        {!hasLocation ? (
          <div className="sidebar-empty welcome">
            <div className="welcome-glow" />
            <span className="empty-icon-large">📍</span>
            <h3 className="empty-title">Welcome to കേരള ഹബ്</h3>
            <p className="empty-text">
              Select a <strong>State</strong> and <strong>Place</strong> above to discover IT companies and Tech Hubs in that area.
            </p>
          </div>
        ) : filteredCompanies.length === 0 ? (
          <div className="sidebar-empty">
            <span className="empty-icon-large">😕</span>
            <h3 className="empty-title">
              {searchQuery ? "No Matches" : "No IT Companies Found"}
            </h3>
            <p className="empty-text">
              {searchQuery
                ? `No companies matching "${searchQuery}".`
                : "No IT companies found within 15 km. Try a different location."}
            </p>
          </div>
        ) : (

          filteredCompanies.map((company) => (
            <CompanyCard
              key={company.id}
              company={company}
              isActive={company.id === activeCompanyId}
              onClick={() => onCompanyClick(company)}
            />
          ))
        )}
      </div>
    </aside>
  );
}
