import { Globe, ShieldAlert, Zap, CloudLightning, Navigation, AlertTriangle } from 'lucide-react';

const HomePage = () => {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 font-sans overflow-y-auto">

            {/* Moving Alert Marquee */}
            <div className="w-full bg-amber-500/10 border-b border-amber-500/20 py-2 overflow-hidden flex items-center relative z-50">
                <style>{`
                    @keyframes marquee {
                        0% { transform: translateX(100vw); }
                        100% { transform: translateX(-100%); }
                    }
                    .animate-marquee {
                        display: inline-block;
                        white-space: nowrap;
                        animation: marquee 25s linear infinite;
                    }
                `}</style>
                <div className="animate-marquee flex items-center">
                    <AlertTriangle className="w-4 h-4 text-amber-500 mr-3 inline" />
                    <span className="text-amber-400 text-sm font-semibold tracking-wide uppercase">
                        Weather Advisory: Please take necessary precautions during heavy rain and severe weather conditions. Avoid waterlogged areas, secure loose outdoor objects, and limit unnecessary travel.
                    </span>
                    <AlertTriangle className="w-4 h-4 text-amber-500 ml-3 inline" />
                </div>
            </div>

            {/* Hero Section */}
            <section className="relative flex flex-col items-center justify-center min-h-[70vh] text-center p-6 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/40 via-slate-950 to-slate-950 -z-10"></div>
                <div className="inline-flex items-center px-4 py-2 bg-blue-500/10 rounded-full mb-6 border border-blue-500/20">
                    <Globe className="w-4 h-4 text-blue-400 mr-2" />
                    <span className="text-blue-300 text-sm font-medium tracking-wide uppercase">Global Monitoring Network</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-400 mb-6 pb-2">
                    Next-Gen Weather AI Agent
                </h1>
                <p className="text-xl text-slate-400 max-w-2xl leading-relaxed">
                    Harnessing the power of predictive neural networks to deliver hyper-accurate, global meteorological insights and safety alerts.
                </p>
            </section>

            {/* General Weather Info Section */}
            <section className="max-w-6xl mx-auto px-6 py-16">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-white">Atmospheric Intelligence</h2>
                        <p className="text-slate-400 leading-relaxed text-lg">
                            Our AI model processes millions of data points from satellites, radar systems, and oceanic sensors every second. By recognizing complex atmospheric patterns, it anticipates weather shifts before they happen.
                        </p>
                        <div className="flex gap-4 pt-4">
                            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex-1">
                                <Zap className="w-8 h-8 text-yellow-400 mb-3" />
                                <h3 className="font-semibold text-white mb-1">Real-time Processing</h3>
                                <p className="text-sm text-slate-500">Instant anomaly detection</p>
                            </div>
                            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex-1">
                                <Navigation className="w-8 h-8 text-blue-400 mb-3" />
                                <h3 className="font-semibold text-white mb-1">Spatial Mapping</h3>
                                <p className="text-sm text-slate-500">3D global storm tracking</p>
                            </div>
                        </div>
                    </div>
                    {/* Image Placeholder - Replace with an actual graphic in your app */}
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-900 aspect-video flex items-center justify-center">
                        <div className="text-slate-600 flex flex-col items-center">
                            <Globe className="w-16 h-16 mb-4 opacity-50" />
                            <span>[Insert Global Weather Visualization Here]</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Safety Measures Section */}
            <section className="bg-slate-900 border-t border-slate-800 py-20 mt-12">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <ShieldAlert className="w-12 h-12 text-red-400 mx-auto mb-4" />
                        <h2 className="text-3xl font-bold text-white">Severe Weather Safety Protocols</h2>
                        <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
                            Preparedness is your best defense against extreme weather events. Follow these AI-curated safety guidelines.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="bg-slate-950 border border-slate-800 p-8 rounded-3xl hover:border-blue-500/50 transition-colors">
                            <CloudLightning className="w-10 h-10 text-cyan-400 mb-4" />
                            <h3 className="text-xl font-semibold text-white mb-3">Storm Preparedness</h3>
                            <ul className="space-y-2 text-slate-400 text-sm">
                                <li>• Secure loose outdoor objects</li>
                                <li>• Prepare an emergency kit (water, radio, flashlight)</li>
                                <li>• Identify safe shelter areas away from windows</li>
                            </ul>
                        </div>

                        <div className="bg-slate-950 border border-slate-800 p-8 rounded-3xl hover:border-blue-500/50 transition-colors">
                            <ShieldAlert className="w-10 h-10 text-orange-400 mb-4" />
                            <h3 className="text-xl font-semibold text-white mb-3">Evacuation Readiness</h3>
                            <ul className="space-y-2 text-slate-400 text-sm">
                                <li>• Keep vehicle fuel tanks at least half full</li>
                                <li>• Map out primary and alternate evacuation routes</li>
                                <li>• Store important documents in waterproof containers</li>
                            </ul>
                        </div>

                        <div className="bg-slate-950 border border-slate-800 p-8 rounded-3xl hover:border-blue-500/50 transition-colors">
                            <Zap className="w-10 h-10 text-red-400 mb-4" />
                            <h3 className="text-xl font-semibold text-white mb-3">Power Outage Guide</h3>
                            <ul className="space-y-2 text-slate-400 text-sm">
                                <li>• Keep freezers and refrigerators closed</li>
                                <li>• Use flashlights instead of candles</li>
                                <li>• Disconnect appliances to avoid surges</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;