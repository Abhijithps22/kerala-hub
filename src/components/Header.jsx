import { useState } from "react";
import statesAndCities from "../data/statesAndCities";
import "./Header.css";

export default function Header({ onLocationSelect, selectedLocation, companyCount, onRefresh, isRefreshing }) {
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const currentStateCities = selectedState
    ? statesAndCities.find((s) => s.state === selectedState)?.cities || []
    : [];

  const handleStateChange = (e) => {
    const stateName = e.target.value;
    setSelectedState(stateName);
    setSelectedCity("");
    if (!stateName) {
      onLocationSelect(null);
    }
  };

  const handleCityChange = (e) => {
    const cityName = e.target.value;
    setSelectedCity(cityName);
    if (!cityName) {
      onLocationSelect(null);
      return;
    }
    const city = currentStateCities.find((c) => c.name === cityName);
    if (city) {
      onLocationSelect({ lat: city.lat, lng: city.lng, name: cityName, state: selectedState });
    }
  };


  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">
          <svg className="logo-icon-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="url(#gradient)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 17L12 22L22 17" stroke="url(#gradient)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12L12 17L22 12" stroke="url(#gradient)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <defs>
              <linearGradient id="gradient" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                <stop stopColor="#6366f1" />
                <stop offset="1" stopColor="#ec4899" />
              </linearGradient>
            </defs>
          </svg>
          <h1 className="logo-text">
            കേരള<span className="logo-highlight"> ഹബ്</span>
          </h1>
        </div>
      </div>

      <div className="header-center">
        <div className="selectors">
          <div className="select-wrapper">
            <label className="select-label">State</label>
            <select
              className="select-input"
              value={selectedState}
              onChange={handleStateChange}
            >
              <option value="" disabled={!!selectedState}>Select State</option>
              {statesAndCities.map((s) => (
                <option key={s.state} value={s.state}>
                  {s.state}
                </option>
              ))}
            </select>

          </div>

          <div className="select-divider" />

          <div className="select-wrapper">
            <label className="select-label">Place</label>
            <select
              className="select-input"
              value={selectedCity}
              onChange={handleCityChange}
              disabled={!selectedState}
            >
              <option value="" disabled={!!selectedCity}>
                {selectedState ? "Select Place" : "Select state first"}
              </option>
              {currentStateCities.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>

          </div>
        </div>
      </div>
      <div className="header-right">
        {/* <button 
          className="refresh-btn" 
          onClick={onRefresh} 
          disabled={isRefreshing}
          title="Scrape latest live data"
        >
          {isRefreshing ? (
            <span className="refresh-spinner" />
          ) : (
            <>
              <span className="refresh-text">Get More Companies</span>
            </>
          )}


        </button> */}
      </div>
    </header>
  );
}
