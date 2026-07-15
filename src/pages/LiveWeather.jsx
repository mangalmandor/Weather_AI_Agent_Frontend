import { useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchWeatherData } from '../redux/weatherSlice';
import { debounce } from 'lodash'; // Import debounce from lodash
import { Search, MapPin, Wind, Droplets, Cloud, Loader2, Activity } from 'lucide-react';

const LiveWeather = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const dispatch = useDispatch();

    console.log("Entire Global Store:", useSelector((state) => state));

    // Pull state directly from Redux
    const { currentWeather, isLoading, error } = useSelector((state) => state.weather);

    // 1. Create a debounced dispatch function using useCallback
    // Switch from useCallback to useMemo
    const debouncedSearch = useMemo(
        () =>
            debounce((query) => {
                if (query.trim()) {
                    dispatch(fetchWeatherData(query));
                }
            }, 500),
        [dispatch] // ESLint can now see and track this dependency clearly
    );

    // 2. Handle input changes and trigger the debounce trigger
    const handleInputChange = (e) => {
        const value = e.target.value;
        setSearchQuery(value);
        debouncedSearch(value); // Automatically scans as they type
    };

    // 3. Fallback: If they press enter or click the button, trigger instantly
    const handleManualSearch = (e) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;

        debouncedSearch.cancel(); // Cancel any pending debounced calls
        dispatch(fetchWeatherData(searchQuery));
    };

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-slate-950 text-slate-200 font-sans p-6 flex flex-col items-center pt-12 overflow-y-auto">

            {/* Page Header */}
            <div className="text-center mb-10 space-y-3">
                <div className="inline-flex items-center px-3 py-1 bg-cyan-500/10 rounded-full border border-cyan-500/20 mb-2">
                    <Activity className="w-4 h-4 text-cyan-400 mr-2 animate-pulse" />
                    <span className="text-cyan-300 text-xs font-semibold tracking-widest uppercase">Live Telemetry</span>
                </div>
                <h1 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
                    Atmospheric Scan
                </h1>
                <p className="text-slate-400 text-sm max-w-md mx-auto">
                    Type a global location to initialize real-time automated meteorological data extraction.
                </p>
            </div>

            {/* Search Bar Form */}
            <form onSubmit={handleManualSearch} className="w-full max-w-lg mb-12 relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className={`w-5 h-5 transition-colors duration-300 ${isLoading ? 'text-cyan-400' : 'text-slate-400 group-focus-within:text-blue-400'}`} />
                </div>
                <input
                    type="text"
                    value={searchQuery}
                    onChange={handleInputChange} // Uses the optimized handler
                    placeholder="e.g., Indore, Tokyo, New York..."
                    className="w-full bg-slate-900/50 border border-slate-700 text-white rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all shadow-lg placeholder:text-slate-500 backdrop-blur-sm"
                />
                <button
                    type="submit"
                    disabled={isLoading}
                    className="absolute inset-y-2 right-2 px-6 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-medium transition-colors disabled:opacity-50 flex items-center shadow-[0_0_15px_rgba(37,99,235,0.2)]"
                >
                    {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Scan'}
                </button>
            </form>

            {/* Weather Info Card Container */}
            <div className="w-full max-w-lg transition-all duration-500 ease-out">
                {!currentWeather && !isLoading && !error && (
                    <div className="flex flex-col items-center justify-center py-16 text-slate-600 border border-dashed border-slate-800 rounded-3xl bg-slate-900/20">
                        <MapPin className="w-12 h-12 mb-3 opacity-20" />
                        <p>Awaiting location coordinates...</p>
                    </div>
                )}

                {isLoading && (
                    <div className="flex flex-col items-center justify-center py-16 text-cyan-400 space-y-4">
                        <Loader2 className="w-10 h-10 animate-spin" />
                        <p className="text-sm tracking-widest uppercase animate-pulse">Establishing Connection...</p>
                    </div>
                )}

                {error && !isLoading && (
                    <div className="flex flex-col items-center justify-center py-8 text-red-400 border border-red-900/30 rounded-3xl bg-red-950/10 p-6 text-center">
                        <p className="font-semibold">Scan Failed</p>
                        <p className="text-xs text-slate-400 mt-1">{error}</p>
                    </div>
                )}

                {currentWeather && !isLoading && (
                    <div className="bg-gradient-to-b from-blue-900/20 to-slate-900/80 backdrop-blur-xl border border-blue-500/20 rounded-3xl p-8 shadow-2xl relative overflow-hidden transform animate-[fadeIn_0.5s_ease-out]">
                        <div className="absolute -top-20 -right-20 opacity-5 pointer-events-none">
                            <Cloud className="w-96 h-96 text-blue-300" />
                        </div>

                        <div className="flex items-center justify-between mb-8 relative z-10">
                            <div className="flex items-center">
                                <div className="p-2 bg-blue-500/10 rounded-lg mr-3">
                                    <MapPin className="w-5 h-5 text-blue-400" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-white">{currentWeather.city}</h2>
                                    <p className="text-slate-400 text-sm">Target Acquired</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-semibold rounded-full border border-emerald-500/20">
                                    Live
                                </span>
                            </div>
                        </div>

                        <div className="flex items-center justify-between mb-8 relative z-10 border-b border-slate-700/50 pb-8">
                            <div>
                                <div className="flex items-start">
                                    <span className="text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-400">
                                        {currentWeather.temperature}
                                    </span>
                                    <span className="text-3xl text-blue-400 mt-2 font-light">°C</span>
                                </div>
                                <p className="text-slate-300 text-lg mt-1">{currentWeather.condition}</p>
                            </div>
                            <div className="text-right text-slate-400 space-y-1">
                                <p className="text-sm">Feels like</p>
                                <p className="text-2xl font-medium text-slate-200">{currentWeather.feels_like || currentWeather.temp}°</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 relative z-10">
                            <div className="bg-slate-900/50 border border-slate-700/50 rounded-2xl p-4 flex items-center hover:border-blue-500/30 transition-colors group">
                                <div className="p-2 bg-slate-800 rounded-lg mr-3 group-hover:bg-blue-900/30 transition-colors">
                                    <Wind className="w-5 h-5 text-cyan-400" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400 mb-0.5">Wind Speed</p>
                                    <p className="font-semibold text-slate-200">{currentWeather.wind} km/h</p>
                                </div>
                            </div>

                            <div className="bg-slate-900/50 border border-slate-700/50 rounded-2xl p-4 flex items-center hover:border-blue-500/30 transition-colors group">
                                <div className="p-2 bg-slate-800 rounded-lg mr-3 group-hover:bg-blue-900/30 transition-colors">
                                    <Droplets className="w-5 h-5 text-blue-400" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400 mb-0.5">Humidity</p>
                                    <p className="font-semibold text-slate-200">{currentWeather.humidity}%</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default LiveWeather;