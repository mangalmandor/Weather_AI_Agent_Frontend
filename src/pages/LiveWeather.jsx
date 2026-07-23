import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchWeatherData } from '../redux/weatherSlice';
import {
    Search, MapPin, Wind, Droplets, Cloud, Loader2,
    Activity, Calendar, Sun, CloudRain, CloudLightning,
    CloudSnow, Gauge, CloudFog, TestTubes,
    ChevronDown, ChevronUp // Added toggle icons
} from 'lucide-react';

const LiveWeather = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [minLoadingTimer, setMinLoadingTimer] = useState(false);
    const [clearOnReveal, setClearOnReveal] = useState(false);

    // New state to handle the wrap/unwrap feature for the forecast
    const [showForecast, setShowForecast] = useState(false);

    const dispatch = useDispatch();
    const { currentWeather, isLoading, error } = useSelector((state) => state.weather);

    const showSkeleton = isLoading || minLoadingTimer;
    const skeletonStartTime = useRef(null);

    useEffect(() => {
        if (showSkeleton) {
            skeletonStartTime.current = performance.now();
            console.log('%c💀 [Skeleton] Mounted to DOM', 'color: #38bdf8; font-weight: bold;');
        } else if (skeletonStartTime.current) {
            const duration = (performance.now() - skeletonStartTime.current).toFixed(2);
            console.log(`%c✨ [Skeleton] Unmounted. Total display time: ${duration} ms`, 'color: #34d399; font-weight: bold;');
            skeletonStartTime.current = null;
        }
    }, [showSkeleton]);

    useEffect(() => {
        if (!showSkeleton && clearOnReveal) {
            setSearchQuery('');
            setClearOnReveal(false);
        }
    }, [showSkeleton, clearOnReveal]);

    const handleInputChange = (e) => {
        setSearchQuery(e.target.value);
    };

    const handleCheckWeather = async (e) => {
        e.preventDefault();

        const queryToFetch = searchQuery;
        if (!queryToFetch.trim()) return;

        console.log(`%c🚀 [API Request] Fetching weather for "${queryToFetch}"...`, 'color: #facc15; font-weight: bold;');
        const apiStartTime = performance.now();

        setMinLoadingTimer(true);
        // Reset forecast view when a new search initializes
        setShowForecast(false);

        try {
            await dispatch(fetchWeatherData(queryToFetch)).unwrap();
            const apiLatency = (performance.now() - apiStartTime).toFixed(2);
            console.log(`%c⏱️ [API Response Time]: ${apiLatency} ms`, 'color: #a78bfa; font-weight: bold;');

            setClearOnReveal(true);
        } catch (err) {
            const apiLatency = (performance.now() - apiStartTime).toFixed(2);
            console.log(`%c❌ [API Error] Failed after ${apiLatency} ms`, 'color: #f87171; font-weight: bold;', err);
        }

        setTimeout(() => {
            setMinLoadingTimer(false);
        }, 800);
    };

    const renderWeatherIcon = (condition) => {
        const cond = condition.toLowerCase();
        if (cond.includes('rain') || cond.includes('drizzle')) return <CloudRain className="w-6 h-6 text-blue-400" />;
        if (cond.includes('storm') || cond.includes('thunder')) return <CloudLightning className="w-6 h-6 text-purple-400" />;
        if (cond.includes('snow')) return <CloudSnow className="w-6 h-6 text-white" />;
        if (cond.includes('cloud')) return <Cloud className="w-6 h-6 text-slate-400" />;
        return <Sun className="w-6 h-6 text-amber-400" />;
    };

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-slate-950 text-slate-200 font-sans p-6 flex flex-col items-center pt-12 overflow-y-auto overflow-x-hidden">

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
            <form onSubmit={handleCheckWeather} className="w-full max-w-lg mb-12 relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className={`w-5 h-5 transition-colors duration-300 ${showSkeleton ? 'text-cyan-400' : 'text-slate-400 group-focus-within:text-blue-400'}`} />
                </div>
                <input
                    type="text"
                    value={searchQuery}
                    onChange={handleInputChange}
                    placeholder="e.g., Indore, Tokyo, New York..."
                    className="w-full bg-slate-900/50 border border-slate-700 text-white rounded-2xl py-4 pl-12 pr-36 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all shadow-lg placeholder:text-slate-500 backdrop-blur-sm"
                />
                <button
                    type="submit"
                    disabled={showSkeleton}
                    className="absolute inset-y-2 right-2 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-medium transition-colors disabled:opacity-50 flex items-center shadow-[0_0_15px_rgba(37,99,235,0.2)]"
                >
                    {showSkeleton ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : 'Check Weather'}
                </button>
            </form>

            <div className="w-full max-w-6xl transition-all duration-500 ease-out pb-12">

                {!currentWeather && !showSkeleton && !error && (
                    <div className="flex flex-col items-center justify-center py-16 text-slate-600 border border-dashed border-slate-800 rounded-3xl bg-slate-900/20 max-w-2xl mx-auto">
                        <MapPin className="w-12 h-12 mb-3 opacity-20" />
                        <p>Awaiting location coordinates...</p>
                    </div>
                )}

                {/* --- SKELETON LOADER --- */}
                {showSkeleton && (
                    <div className={`grid grid-cols-1 ${showForecast ? 'lg:grid-cols-3' : 'max-w-2xl mx-auto'} gap-6 w-full animate-pulse transition-all duration-500`}>
                        <div className={`${showForecast ? 'lg:col-span-2' : 'col-span-1'} bg-slate-900/40 backdrop-blur-md border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden`}>
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center">
                                    <div className="w-10 h-10 bg-slate-800/80 rounded-lg mr-3"></div>
                                    <div>
                                        <div className="w-32 h-6 bg-slate-800/80 rounded-md mb-2"></div>
                                        <div className="w-24 h-4 bg-slate-800/80 rounded-md"></div>
                                    </div>
                                </div>
                                <div className="w-14 h-6 bg-slate-800/80 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between mb-8 border-b border-slate-700/50 pb-8">
                                <div>
                                    <div className="w-32 h-20 bg-slate-800/80 rounded-xl mb-3"></div>
                                    <div className="w-24 h-5 bg-slate-800/80 rounded-md"></div>
                                </div>
                                <div className="space-y-2 flex flex-col items-end">
                                    <div className="w-16 h-4 bg-slate-800/80 rounded-md"></div>
                                    <div className="w-12 h-8 bg-slate-800/80 rounded-md"></div>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {[...Array(6)].map((_, i) => (
                                    <div key={i} className="h-20 bg-slate-800/80 rounded-2xl"></div>
                                ))}
                            </div>
                            {/* Skeleton for the toggle button */}
                            <div className="w-full h-12 bg-slate-800/80 rounded-2xl mt-6"></div>
                        </div>

                        {showForecast && (
                            <div className="lg:col-span-1 bg-slate-900/40 backdrop-blur-md border border-slate-800 rounded-3xl p-6 shadow-2xl">
                                <div className="w-32 h-4 bg-slate-800/80 rounded-md mb-6"></div>
                                <div className="flex flex-col gap-3">
                                    {[...Array(7)].map((_, i) => (
                                        <div key={i} className="h-16 bg-slate-800/80 rounded-2xl"></div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {error && !showSkeleton && (
                    <div className="flex flex-col items-center justify-center py-8 text-red-400 border border-red-900/30 rounded-3xl bg-red-950/10 p-6 text-center max-w-2xl mx-auto">
                        <p className="font-semibold">Scan Failed</p>
                        <p className="text-xs text-slate-400 mt-1">{error}</p>
                    </div>
                )}

                {/* --- LOADED UI --- */}
                {currentWeather && !showSkeleton && (
                    <div className={`grid grid-cols-1 ${showForecast ? 'lg:grid-cols-3' : 'max-w-2xl mx-auto'} gap-6 transition-all duration-500 ease-in-out`}>

                        {/* PART 1: MAIN WEATHER DETAILS */}
                        <div className={`${showForecast ? 'lg:col-span-2' : 'col-span-1'} bg-gradient-to-b from-blue-900/20 to-slate-900/80 backdrop-blur-xl border border-blue-500/20 rounded-3xl p-8 shadow-2xl relative overflow-hidden transition-all duration-500`}>
                            <div className="absolute -top-20 -right-20 opacity-5 pointer-events-none">
                                <Cloud className="w-96 h-96 text-blue-300" />
                            </div>

                            {/* Header */}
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

                            {/* Temperature & Condition */}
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
                                    <p className="text-2xl font-medium text-slate-200">{currentWeather.feels_like || currentWeather.temperature}°</p>
                                </div>
                            </div>

                            {/* Metrics Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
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

                                <div className="bg-slate-900/50 border border-slate-700/50 rounded-2xl p-4 flex items-center hover:border-amber-500/30 transition-colors group">
                                    <div className="p-2 bg-slate-800 rounded-lg mr-3 group-hover:bg-amber-900/30 transition-colors">
                                        <Sun className="w-5 h-5 text-amber-400" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-400 mb-0.5">UV Index</p>
                                        <p className="font-semibold text-slate-200">{currentWeather.uv || '--'}</p>
                                    </div>
                                </div>

                                <div className="bg-slate-900/50 border border-slate-700/50 rounded-2xl p-4 flex items-center hover:border-emerald-500/30 transition-colors group">
                                    <div className="p-2 bg-slate-800 rounded-lg mr-3 group-hover:bg-emerald-900/30 transition-colors">
                                        <Gauge className="w-5 h-5 text-emerald-400" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-400 mb-0.5">Air Quality (AQI)</p>
                                        <p className="font-semibold text-slate-200">{currentWeather.aqi || '--'}</p>
                                    </div>
                                </div>

                                <div className="bg-slate-900/50 border border-slate-700/50 rounded-2xl p-4 flex items-center hover:border-orange-500/30 transition-colors group">
                                    <div className="p-2 bg-slate-800 rounded-lg mr-3 group-hover:bg-orange-900/30 transition-colors">
                                        <CloudFog className="w-5 h-5 text-orange-400" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-400 mb-0.5">CO</p>
                                        <p className="font-semibold text-slate-200">{currentWeather.co || '--'}</p>
                                    </div>
                                </div>

                                <div className="bg-slate-900/50 border border-slate-700/50 rounded-2xl p-4 flex items-center hover:border-purple-500/30 transition-colors group">
                                    <div className="p-2 bg-slate-800 rounded-lg mr-3 group-hover:bg-purple-900/30 transition-colors">
                                        <TestTubes className="w-5 h-5 text-purple-400" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-400 mb-0.5">NO2</p>
                                        <p className="font-semibold text-slate-200">{currentWeather.no2 || '--'}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Expand/Collapse Toggle Button */}
                            {currentWeather.forecast && currentWeather.forecast.length > 0 && (
                                <button
                                    onClick={() => setShowForecast(!showForecast)}
                                    className="mt-6 w-full py-3.5 bg-slate-800/40 hover:bg-slate-700/60 border border-slate-700/50 rounded-2xl flex items-center justify-center gap-3 text-slate-300 font-medium transition-all group relative z-10"
                                >
                                    <Calendar className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                                    <span>{showForecast ? 'Hide 7-Day Trajectory' : 'View 7-Day Trajectory'}</span>
                                    {showForecast ? (
                                        <ChevronUp className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                                    ) : (
                                        <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                                    )}
                                </button>
                            )}
                        </div>

                        {/* PART 2: 7-DAY FORECAST */}
                        {showForecast && currentWeather.forecast && (
                            <div className="lg:col-span-1 bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6 shadow-2xl flex flex-col h-full animate-[fadeIn_0.4s_ease-out]">
                                <div className="flex items-center mb-6">
                                    <Calendar className="w-4 h-4 text-cyan-400 mr-2" />
                                    <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-widest">
                                        7-Day Trajectory
                                    </h3>
                                </div>

                                <div className="flex flex-col gap-3 flex-grow">
                                    {currentWeather.forecast.map((day, idx) => (
                                        <div
                                            key={idx}
                                            className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-4 flex items-center justify-between hover:border-blue-500/40 hover:bg-slate-800/80 transition-all cursor-default group"
                                        >
                                            <p className="text-slate-300 font-medium w-12">{day.date}</p>

                                            <div className="flex flex-col items-center flex-1 px-2">
                                                <div className="group-hover:scale-110 transition-transform duration-300">
                                                    {renderWeatherIcon(day.condition)}
                                                </div>
                                                <p className="text-slate-500 text-[10px] mt-1 text-center truncate max-w-[80px]">
                                                    {day.condition}
                                                </p>
                                            </div>

                                            <p className="text-white font-bold text-lg text-right w-12">{day.temp}°</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                    </div>
                )}
            </div>
        </div>
    );
};

export default LiveWeather;