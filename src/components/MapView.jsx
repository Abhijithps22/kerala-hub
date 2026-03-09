import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Circle,
  useMap,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./MapView.css";

const INITIAL_VIEW = {
  lat: 10.8505,
  lng: 76.2711,
  zoom: 7,
};

/* ------------------------------------------------------------------
   CUSTOM LEAFLET ICONS
------------------------------------------------------------------ */
const createCompanyIcon = (isActive) =>
  L.divIcon({
    className: "custom-div-icon",
    html: `
    <div class="company-pin ${isActive ? "active" : ""}">
      <div class="pin-head"></div>
      <div class="pin-tail"></div>
    </div>
  `,
    iconSize: [30, 40],
    iconAnchor: [15, 40],
    popupAnchor: [0, -40],
  });

const gpsIcon = L.divIcon({
  className: "custom-div-icon",
  html: `
    <div class="gps-marker">
      <div class="gps-dot">
        <div class="gps-pulse"></div>
      </div>
    </div>
  `,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

const locationIcon = L.divIcon({
  className: "custom-div-icon",
  html: `
    <div class="location-marker">
      <div class="location-dot"></div>
    </div>
  `,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});


/* ------------------------------------------------------------------
   HELPER COMPONENTS
------------------------------------------------------------------ */

// Component to handle map clicks for radius search
function MapEvents({ onMapClick }) {
  useMapEvents({
    click(e) {
      if (onMapClick) {
        onMapClick({ lat: e.latlng.lat, lng: e.latlng.lng });
      }
    },
  });
  return null;
}

// Component to handle programmatic flying/centering
function MapController({ selectedLocation, activeCompany }) {
  const map = useMap();

  useEffect(() => {
    if (activeCompany) {
      map.flyTo([activeCompany.lat, activeCompany.lng], 14, {
        duration: 1.2,
      });
    } else if (selectedLocation) {
      map.flyTo([selectedLocation.lat, selectedLocation.lng], 12, {
        duration: 1.2,
      });
    }
  }, [activeCompany, selectedLocation, map]);

  return null;
}

/* ------------------------------------------------------------------
   MAIN COMPONENT
------------------------------------------------------------------ */
export default function MapView({
  companies,
  selectedLocation,
  activeCompany,
  onMapClick,
  onCompanyClick,
  radiusKm,
  userLocation,
  loading,
}) {
  const [activePopupId, setActivePopupId] = useState(null);

  // Keep internal popup state synced with active company
  useEffect(() => {
    if (activeCompany) {
      setActivePopupId(activeCompany.id);
    } else {
      setActivePopupId(null);
    }
  }, [activeCompany]);

  // Use a dark map style from CartoDB (matches user's dark aesthetic)
  const mapTileUrl =
    "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png";

  return (
    <div className="map-wrapper">
      <MapContainer
        center={[INITIAL_VIEW.lat, INITIAL_VIEW.lng]}
        zoom={INITIAL_VIEW.zoom}
        style={{ width: "100%", height: "100%" }}
        zoomControl={false}
      >
        <TileLayer
          url={mapTileUrl}
          attribution='&copy; <a href="https://carto.com/">CartoDB</a>'
        />

        <MapEvents onMapClick={onMapClick} />
        <MapController
          selectedLocation={selectedLocation}
          activeCompany={activeCompany}
        />

        {/* Selected Area Radius */}
        {selectedLocation && (
          <Circle
            center={[selectedLocation.lat, selectedLocation.lng]}
            radius={radiusKm * 1000}
            pathOptions={{
              color: "#3b82f6",
              fillColor: "#3b82f6",
              fillOpacity: 0.08,
              weight: 1.5,
              dashArray: "4, 4",
            }}
          />
        )}

        {/* GPS Location */}
        {userLocation && (
          <Marker
            position={[userLocation.lat, userLocation.lng]}
            icon={gpsIcon}
          />
        )}

        {/* Target Location Search Center */}
        {selectedLocation && (
          <Marker
            position={[selectedLocation.lat, selectedLocation.lng]}
            icon={locationIcon}
          />
        )}

        {/* Company Pins */}
        {companies.map((company) => {
          const isActive = company.id === activeCompany?.id || company.id === activePopupId;

          return (
            <Marker
              key={company.id}
              position={[company.lat, company.lng]}
              icon={createCompanyIcon(isActive)}
              eventHandlers={{
                click: () => {
                  setActivePopupId(company.id);
                  if (onCompanyClick) onCompanyClick(company);
                },
              }}
            >
              <Popup
                onClose={() => setActivePopupId(null)}
                className="company-popup"
                closeButton={true}
                closeOnClick={false}
                autoPan={false}
              >
                <div className="popup-content">
                  <h3 className="popup-name">{company.name}</h3>
                  <span
                    className={`popup-category cat-${(
                      company.type || "company"
                    ).toLowerCase()}`}
                  >
                    {company.type || "Company"}
                  </span>
                  {company.address && (
                    <p className="popup-address">{company.address}</p>
                  )}
                  {company._distance != null && (
                    <p className="popup-distance">
                      📍{" "}
                      {company._distance < 1
                        ? `${(company._distance * 1000).toFixed(0)} m away`
                        : `${company._distance.toFixed(1)} km away`}
                    </p>
                  )}
                  {company.website && (
                    <a
                      className="popup-link"
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit Website →
                    </a>
                  )}
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      {/* Loading Overlay */}
      {loading && (
        <div className="map-loading-overlay">
          <div className="loading-spinner" />
          <p className="loading-text">Fetching live data...</p>
        </div>
      )}

      {/* Helper Overlay when nothing selected */}
      {!selectedLocation && !loading && (
        <div className="map-overlay">
          <div className="overlay-card">
            <span className="overlay-icon">👆</span>
            <div>
              <p className="overlay-text-main">
                Click on the map or search above
              </p>
              <p className="overlay-text-sub">
                to discover Tech Hubs nearby
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
