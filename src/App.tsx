import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from './store';
import { setCities, setQuery, setSelectedCity } from './store/citySlice';
import { City } from './types';
import { CityGrid } from './components/CityGrid';
import { MapPreview } from './components/MapPreview';

export default function App() {
  const dispatch = useDispatch();
  
  // 1. Grab global state from Redux
  const { cities, loading, query, selectedCity } = useSelector(
    (state: RootState) => state.city
  );

  // 2. Fetch Data (Simulated API)
  useEffect(() => {
    const fetchData = async () => {
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Explicitly type mockData as City[] to satisfy TypeScript
      const mockData: City[] = [
  { id: 1, name: "New York", country: "USA", population: "8.8M", lat: 40.7128, lng: -74.0060 },
  { id: 2, name: "Madrid", country: "Spain", population: "3.2M", lat: 40.4168, lng: -3.7038 },
  { id: 3, name: "Tokyo", country: "Japan", population: "13.9M", lat: 35.6762, lng: 139.6503 },
  { id: 4, name: "Berlin", country: "Germany", population: "3.7M", lat: 52.5200, lng: 13.4050 },
  { id: 5, name: "Paris", country: "France", population: "2.1M", lat: 48.8566, lng: 2.3522 }
];

      dispatch(setCities(mockData));
    };

    fetchData();
  }, [dispatch]);

  // 3. Derived State: Filtered List
  // We type 'c' as 'City' to avoid the "implicit any" error
  const filteredData = cities.filter((c: City) =>
    c.name.toLowerCase().includes(query.toLowerCase()) ||
    c.country.toLowerCase().includes(query.toLowerCase())
  );

  // 4. Loading State
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-slate-500 font-medium">Loading Geo-Intelligence...</p>
        </div>
      </div>
    );
  }

  // 5. Main UI (Wrapped in a single parent div)
  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12 font-sans">
      <div className="max-w-6xl mx-auto">
        
        <header className="mb-10">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">
            GeoExplorer <span className="text-blue-600">.</span>
          </h1>
          <p className="text-slate-500 mt-2">Enterprise Analytics Interface</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar Area */}
          <aside className="lg:col-span-1 space-y-6">
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                Quick Search
              </label>
              <input 
                type="text"
                placeholder="Search by city..."
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition"
                value={query}
                onChange={(e) => dispatch(setQuery(e.target.value))}
              />
            </div>

            {selectedCity && (
              <div className="bg-blue-600 p-5 rounded-2xl shadow-lg text-white animate-in slide-in-from-left-4 duration-300">
                <p className="text-blue-200 text-xs font-bold uppercase mb-1">Active Selection</p>
                <h2 className="text-xl font-bold">{selectedCity.name}</h2>
                <p className="text-sm opacity-90">{selectedCity.country}</p>
                <button 
                  onClick={() => dispatch(setSelectedCity(null))}
                  className="mt-4 text-xs bg-blue-500 hover:bg-blue-400 px-3 py-1 rounded-lg transition"
                >
                  Clear Selection
                </button>
              </div>
            )}
          </aside>

          {/* Main Grid Area */}
          <main className="lg:col-span-3 space-y-6">
  <MapPreview /> {/* The New Map! */}
  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-2 overflow-hidden">
     <CityGrid data={filteredData} onSelect={(city) => dispatch(setSelectedCity(city))} />
  </div>
</main>

        </div>
      </div>
    </div>
  );
}