import { Link } from 'react-router-dom';
import { CloudSun, User, Menu } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="sticky top-0 z-50 w-full bg-slate-950/80 backdrop-blur-xl border-b border-slate-800 text-slate-200 font-sans">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

                {/* Logo Section */}
                <Link to="/" className="flex items-center gap-3 cursor-pointer group">
                    <div className="p-2 bg-blue-500/10 rounded-lg group-hover:bg-blue-500/20 transition-colors border border-blue-500/20">
                        <CloudSun className="w-5 h-5 text-blue-400" />
                    </div>
                    <span className="font-bold text-xl tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
                        NexusAI
                    </span>
                </Link>

                {/* Desktop Navigation Links */}
                <div className="hidden md:flex items-center gap-8">
                    <Link to="/" className="text-sm font-medium text-slate-400 hover:text-slate-200 transition-colors">
                        Home
                    </Link>
                    <Link to="/weather" className="text-sm font-medium text-slate-400 hover:text-slate-200 transition-colors">
                        Weather Info
                    </Link>
                    <Link to="/agent" className="text-sm font-medium text-slate-400 hover:text-slate-200 transition-colors">
                        AI-Agent
                    </Link>
                    <Link to="/maps" className="text-sm font-medium text-slate-400 hover:text-slate-200 transition-colors">
                        Radar Maps
                    </Link>
                </div>

                {/* Profile & Mobile Menu Section */}
                <div className="flex items-center gap-4">
                    <button className="md:hidden p-2 text-slate-400 hover:text-white transition-colors">
                        <Menu className="w-5 h-5" />
                    </button>

                    <button className="flex items-center justify-center w-9 h-9 rounded-full bg-slate-900 border border-slate-700 hover:border-blue-500/50 hover:bg-slate-800 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/50">
                        <User className="w-4 h-4 text-slate-400" />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;