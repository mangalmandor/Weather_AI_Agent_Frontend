import { Map, Clock, Activity, Radar } from 'lucide-react';

const RadarMaps = () => {
    return (
        <div className="min-h-[calc(100vh-4rem)] bg-slate-950 text-slate-200 font-sans p-6 flex flex-col items-center justify-center overflow-hidden">

            <div className="text-center space-y-6 max-w-lg mx-auto p-10 bg-slate-900/40 backdrop-blur-xl border border-slate-800 rounded-3xl shadow-2xl relative">

                {/* Decorative Background Icon */}
                <div className="absolute -top-16 -right-16 opacity-5 pointer-events-none">
                    <Map className="w-64 h-64 text-blue-400" />
                </div>

                {/* Animated Badge */}
                <div className="inline-flex items-center px-4 py-1.5 bg-blue-500/10 rounded-full border border-blue-500/20 mb-2 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
                    <Clock className="w-4 h-4 text-blue-400 mr-2 animate-pulse" />
                    <span className="text-blue-300 text-xs font-bold tracking-widest uppercase">
                        Coming Soon
                    </span>
                </div>

                {/* Main Title */}
                <h1 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
                    Live Doppler Radar
                </h1>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-relaxed relative z-10">
                    Advanced meteorological radar visualization is currently undergoing calibration. Soon, you will be able to track live precipitation, storm cells, and atmospheric pressure systems globally.
                </p>

                {/* Bottom Status Bar */}
                <div className="pt-8 mt-4 border-t border-slate-800/80 flex justify-center">
                    <div className="flex items-center space-x-3 text-slate-500 bg-slate-950/50 px-4 py-2 rounded-xl border border-slate-800">
                        <Activity className="w-4 h-4 text-cyan-500 animate-pulse" />
                        <span className="text-xs font-mono tracking-wider uppercase">Awaiting Module Deployment</span>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default RadarMaps;