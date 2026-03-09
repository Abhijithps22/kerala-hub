import { useState, useCallback, useEffect } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import MapView from "./components/MapView";
import { getDistanceKm } from "./api/locationApi";
import "./App.css";

import liveCompaniesList from "./data/liveCompanies.json";
import fallbackCompanies from "./data/companies";

const RADIUS_KM = 15;

export default function App() {
  // Prefer live data from the cron job, fallback to the original curated lists
  const baseData = liveCompaniesList.length > 1 ? liveCompaniesList : fallbackCompanies;

  const [userLocation, setUserLocation] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [companies, setCompanies] = useState([]);
  const [activeCompany, setActiveCompany] = useState(null);

  const [loading, setLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  /* Try to get user's real GPS location on mount */
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
        },
        () => {
          console.log("Geolocation unavailable — distances will be from selected location");
        }
      );
    }
  }, []);

  const handleLocationSelect = useCallback(
    (loc) => {
      if (!loc) {
        setSelectedLocation(null);
        setCompanies([]);
        setActiveCompany(null);
        return;
      }

      setSelectedLocation(loc);
      setActiveCompany(null);

      /* Calculate distance from USER's real location (GPS) if available, else from selected */
      const distFrom = userLocation || loc;

      const nearby = baseData
        .filter((c) => {
          const distToCenter = getDistanceKm(loc.lat, loc.lng, c.lat, c.lng);
          return distToCenter <= RADIUS_KM;
        })
        .map((c) => ({
          ...c,
          _distance: getDistanceKm(distFrom.lat, distFrom.lng, c.lat, c.lng),
        }))
        .sort((a, b) => a._distance - b._distance);

      setCompanies(nearby);
    },
    [userLocation, baseData]
  );


  const handleMapClick = useCallback(
    (loc) => {
      handleLocationSelect(loc);
    },
    [handleLocationSelect]
  );

  const handleCompanyClick = (company) => {
    setActiveCompany(company);
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch('/api/refresh', { method: 'POST' });
      if (!res.ok) throw new Error('Refresh failed');
      
      // Force a reload of the app to pick up the new JSON file
      // Since Vite doesn't natively hot-reload imported JSON without a file save event,
      // the easiest way for the user is an explicit window reload to fetch the new file.
      window.location.reload();
      
    } catch (err) {
      console.error(err);
      alert('Failed to refresh data. Make sure the Vite dev server is running.');
      setIsRefreshing(false);
    }
  };

  return (
    <div className="app">
      <Header
        onLocationSelect={handleLocationSelect}
        selectedLocation={selectedLocation}
        companyCount={companies.length}
        userLocation={userLocation}
        onRefresh={handleRefresh}
        isRefreshing={isRefreshing}
      />
      <div className="app-body">
        <Sidebar
          key={`sidebar-${refreshKey}`}
          companies={companies}
          activeCompanyId={activeCompany?.id}
          onCompanyClick={handleCompanyClick}
          hasLocation={!!selectedLocation}
          loading={loading}
        />
        <MapView
          key={`map-${refreshKey}`}
          companies={companies}
          selectedLocation={selectedLocation}
          activeCompany={activeCompany}
          onMapClick={handleMapClick}
          onCompanyClick={handleCompanyClick}
          radiusKm={RADIUS_KM}
          userLocation={userLocation}
          loading={loading}
        />
      </div>
    </div>
  );
}
