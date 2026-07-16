// import { useState, useRef, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import {
//     addUserMessage,
//     fetchAgentResponse,
//     clearChat,
//     fetchChatHistory,
//     startNewSession,
//     loadSession,
//     fetchSessionLog,
//     removeSessionLog
// } from '../redux/chatSlice';
// import { Mic, MicOff, Send, Cpu, Globe, Terminal, CloudRain, Wind, Zap, Trash2, PlusCircle, History, X } from 'lucide-react';

// const WeatherAgentPage = () => {
//     const dispatch = useDispatch();

//     // 1. DYNAMIC SESSION ID: Extract active sessionId along with messages and logs
//     const { messages, isProcessing, sessionLogs, sessionId } = useSelector((state) => state.chat);

//     const [inputQuery, setInputQuery] = useState('');
//     const [isListening, setIsListening] = useState(false);

//     // Unified state for the history drawer visibility
//     const [showHistory, setShowHistory] = useState(false);
//     const messagesEndRef = useRef(null);

//     const suggestions = [
//         { icon: <CloudRain className="w-4 h-4" />, text: "Will it rain in Indore tomorrow?" },
//         { icon: <Wind className="w-4 h-4" />, text: "Current wind speed in Tokyo" },
//         { icon: <Zap className="w-4 h-4" />, text: "Track severe storms near me" }
//     ];

//     // 2. BACKEND LOAD: Fetch all active session groups for the history drawer on component mount
//     useEffect(() => {
//         if (dispatch(fetchSessionLog)) {
//             dispatch(fetchSessionLog());
//         }
//     }, [dispatch, sessionId]);

//     // 3. DYNAMIC CONVERSATION LOAD: Fetch specific messages every time the active session changes
//     useEffect(() => {
//         if (sessionId) {
//             dispatch(fetchChatHistory(sessionId));
//         }
//     }, [dispatch, sessionId]);

//     const scrollToBottom = () => {
//         messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//     };

//     useEffect(() => {
//         scrollToBottom();
//     }, [messages, isProcessing]);

//     const handleSend = (e, overrideText = null) => {
//         e?.preventDefault();
//         const textToProcess = overrideText || inputQuery;

//         if (!textToProcess.trim()) return;

//         // Display user text via Redux state instantly
//         dispatch(addUserMessage(textToProcess));
//         setInputQuery('');
//         setIsListening(false);

//         // Fire payload utilizing the dynamic active sessionId
//         dispatch(fetchAgentResponse({
//             session_id: sessionId || "session_default",
//             message: textToProcess
//         }));
//     };

//     // CLEARS CURRENT CHAT & HIDES DRAWER
//     const handleClearChat = () => {
//         setShowHistory(false);
//         dispatch(clearChat());
//     };

//     // 4. GENERATE NEW SESSION: Dispatch action to wipe message stack and assign a fresh UUID & HIDES DRAWER
//     const handleNewChat = () => {
//         setShowHistory(false);
//         if (dispatch(startNewSession)) {
//             dispatch(startNewSession());
//         } else {
//             dispatch(clearChat());
//         }
//     };

//     // 5. SWITCH SESSION: Click handler to view past logs and fetch their target message trees
//     const handleSelectSession = (id) => {
//         if (dispatch(loadSession)) {
//             dispatch(loadSession(id));
//         } else {
//             dispatch(fetchChatHistory(id));
//         }
//         setShowHistory(false); // Close the history panel right after selection
//     };

//     const toggleMic = () => setIsListening(!isListening);

//     return (
//         <div className="min-h-[calc(100vh-4rem)] bg-slate-950 text-slate-200 font-sans p-6 lg:p-12 flex items-center justify-center relative overflow-hidden">

//             {/* Global Background Glow */}
//             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950 -z-10"></div>

//             <div className="max-w-7xl w-full mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">

//                 {/* Left Side: Heading & Branding */}
//                 <div className="w-full lg:w-[450px] space-y-6 relative z-10 text-center lg:text-left">
//                     <div className="inline-flex items-center px-4 py-2 bg-blue-500/10 rounded-full border border-blue-500/20 mx-auto lg:mx-0">
//                         <Globe className="w-4 h-4 text-blue-400 mr-2" />
//                         <span className="text-blue-300 text-sm font-medium tracking-wide uppercase">AI Assistant</span>
//                     </div>

//                     <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-200 to-blue-500 leading-tight">
//                         Ask your queries with our Weather Assistant.
//                     </h2>

//                     <p className="text-slate-400 text-lg leading-relaxed">
//                         Speak or type to interact with the Nexus Core. Get hyper-local forecasts, severe weather alerts, and deep atmospheric analyses in real-time.
//                     </p>

//                     <div className="grid grid-cols-2 gap-4 pt-4">
//                         <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-2xl flex items-center gap-3">
//                             <Mic className="w-6 h-6 text-cyan-400" />
//                             <span className="text-sm font-medium text-slate-300">Voice Enabled</span>
//                         </div>
//                         <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-2xl flex items-center gap-3">
//                             <Cpu className="w-6 h-6 text-blue-400" />
//                             <span className="text-sm font-medium text-slate-300">Neural Processing</span>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Right Side: Chatbox Container */}
//                 <div className="flex-1 w-full max-w-2xl h-[650px] flex flex-col bg-slate-900/60 backdrop-blur-2xl border border-slate-700/50 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden relative z-10">

//                     {/* Chat Header with Action Buttons */}
//                     <div className="p-4 border-b border-slate-700/50 flex items-center justify-between bg-slate-900/80">
//                         <div className="flex items-center">
//                             <Terminal className="w-5 h-5 text-cyan-400 mr-3" />
//                             <span className="text-sm font-semibold tracking-widest text-slate-300 uppercase">Secure Terminal</span>
//                         </div>

//                         {/* Action Buttons */}
//                         <div className="flex items-center gap-1 sm:gap-2">
//                             <button
//                                 onClick={handleNewChat}
//                                 className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-800 rounded-lg transition-colors"
//                                 title="New Chat"
//                             >
//                                 <PlusCircle className="w-4 h-4" />
//                             </button>
//                             <button
//                                 onClick={handleClearChat}
//                                 className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-colors"
//                                 title="Clear Chat"
//                             >
//                                 <Trash2 className="w-4 h-4" />
//                             </button>
//                             {/* TOGGLES THE DRAWER OPEN/CLOSED */}
//                             <button
//                                 onClick={() => setShowHistory(prev => !prev)}
//                                 className="p-2 text-slate-400 hover:text-blue-400 hover:bg-slate-800 rounded-lg transition-colors"
//                                 title="Chat History"
//                             >
//                                 <History className="w-4 h-4" />
//                             </button>

//                             <div className="ml-1 sm:ml-2 flex items-center gap-2 border-l border-slate-700 pl-3">
//                                 <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
//                                 <span className="text-xs text-slate-400 hidden sm:inline">Online</span>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Messages Area */}
//                     <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-slate-800 relative">
//                         {messages.length === 0 ? (
//                             <div className="text-center text-slate-500 text-sm mt-20">
//                                 Terminal initialized. Awaiting queries...
//                             </div>
//                         ) : (
//                             messages.map((msg) => (
//                                 <div key={msg.id || msg._id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
//                                     <div className={`max-w-[85%] rounded-2xl p-4 flex gap-4 ${msg.role === 'user'
//                                         ? 'bg-blue-600/20 border border-blue-500/30 text-blue-100 rounded-tr-none'
//                                         : 'bg-slate-800/60 border border-slate-700/50 text-slate-300 rounded-tl-none'
//                                         }`}>
//                                         {msg.role !== 'user' && (
//                                             <div className="mt-1 flex-shrink-0">
//                                                 <Cpu className="w-5 h-5 text-cyan-400" />
//                                             </div>
//                                         )}
//                                         <div>
//                                             <p className="text-sm leading-relaxed">{msg.text || msg.message}</p>
//                                             {msg.timestamp && (
//                                                 <span className="text-[10px] text-slate-500 mt-2 block font-mono">
//                                                     {msg.timestamp}
//                                                 </span>
//                                             )}
//                                         </div>
//                                     </div>
//                                 </div>
//                             ))
//                         )}

//                         {isProcessing && (
//                             <div className="flex justify-start">
//                                 <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl rounded-tl-none p-4 flex items-center gap-3">
//                                     <Cpu className="w-5 h-5 text-cyan-400 animate-pulse" />
//                                     <div className="flex gap-1">
//                                         <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
//                                         <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
//                                         <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
//                                     </div>
//                                 </div>
//                             </div>
//                         )}
//                         <div ref={messagesEndRef} />

//                         {/* History Drawer Overlay */}
//                         <div className={`absolute inset-y-0 right-0 w-full sm:w-80 bg-slate-950/95 backdrop-blur-md border-l border-slate-800 z-20 transform transition-transform duration-300 ease-in-out ${showHistory ? 'translate-x-0' : 'translate-x-full'
//                             }`}>
//                             <div className="p-6 h-full flex flex-col">
//                                 <div className="flex items-center justify-between mb-8">
//                                     <h3 className="text-lg font-semibold text-slate-200 flex items-center gap-2">
//                                         <History className="w-5 h-5 text-blue-400" />
//                                         Session Logs
//                                     </h3>
//                                     <button onClick={() => setShowHistory(false)} className="p-2 text-slate-500 hover:text-white bg-slate-900 rounded-lg">
//                                         <X className="w-5 h-5" />
//                                     </button>
//                                 </div>

//                                 <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-thin scrollbar-thumb-slate-800">
//                                     {sessionLogs && sessionLogs.length > 0 ? (
//                                         sessionLogs.map((item, idx) => (
//                                             <div key={item.id || idx} className="relative group/log">
//                                                 {/* The Main Clickable Session Button */}
//                                                 <button
//                                                     onClick={() => handleSelectSession(item.id)}
//                                                     className={`w-full text-left p-4 pr-12 border rounded-xl transition-colors ${sessionId === item.id
//                                                         ? 'bg-blue-500/10 border-blue-500/40 text-blue-200'
//                                                         : 'bg-slate-900/50 border-slate-800 hover:border-blue-500/30 hover:bg-slate-800 text-slate-300'
//                                                         }`}
//                                                 >
//                                                     <p className="text-sm font-medium truncate">
//                                                         {item.title || `Conversation ${item.id.slice(0, 5)}...`}
//                                                     </p>
//                                                     <span className="text-[10px] text-slate-500 mt-1 block font-mono">
//                                                         {item.date || "Archived"}
//                                                     </span>
//                                                 </button>

//                                                 {/* The Delete Hover Icon */}
//                                                 <button
//                                                     onClick={(e) => {
//                                                         e.stopPropagation(); // Prevents the main button from triggering when clicking the trash can
//                                                         dispatch(removeSessionLog(item.id));
//                                                     }}
//                                                     className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-slate-500 hover:text-red-400 hover:bg-red-900/30 rounded-lg opacity-0 group-hover/log:opacity-100 transition-all"
//                                                     title="Delete Session"
//                                                 >
//                                                     <Trash2 className="w-4 h-4" />
//                                                 </button>
//                                             </div>
//                                         ))
//                                     ) : (
//                                         <p className="text-sm text-slate-500 text-center mt-10">No past sessions found.</p>
//                                     )}
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Input & Suggestions Area */}
//                     <div className="p-4 bg-slate-950/80 border-t border-slate-700/50 z-30">
//                         {messages.length === 0 && (
//                             <div className="flex flex-wrap gap-2 mb-4">
//                                 {suggestions.map((suggestion, idx) => (
//                                     <button
//                                         key={idx}
//                                         onClick={(e) => handleSend(e, suggestion.text)}
//                                         className="flex items-center gap-2 px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-blue-500/50 rounded-xl text-xs text-slate-300 transition-colors"
//                                     >
//                                         <span className="text-blue-400">{suggestion.icon}</span>
//                                         {suggestion.text}
//                                     </button>
//                                 ))}
//                             </div>
//                         )}

//                         <form onSubmit={handleSend} className="relative flex items-center">
//                             <div className="absolute inset-0 bg-slate-900 border border-slate-700 rounded-2xl -z-10"></div>

//                             <button
//                                 type="button"
//                                 onClick={toggleMic}
//                                 className={`p-4 transition-colors rounded-l-2xl ${isListening
//                                     ? 'bg-red-500/10 text-red-400 border-r border-red-500/20'
//                                     : 'text-slate-400 hover:text-cyan-400 border-r border-slate-700'
//                                     }`}
//                             >
//                                 {isListening ? <Mic className="w-5 h-5 animate-pulse" /> : <MicOff className="w-5 h-5" />}
//                             </button>

//                             <input
//                                 type="text"
//                                 value={inputQuery}
//                                 onChange={(e) => setInputQuery(e.target.value)}
//                                 placeholder={isListening ? "Awaiting voice input..." : "Type your weather query..."}
//                                 className="flex-1 bg-transparent border-none py-4 px-4 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-0 text-sm"
//                             />

//                             <button
//                                 type="submit"
//                                 disabled={!inputQuery.trim() && !isListening}
//                                 className="p-4 text-blue-400 hover:text-blue-300 disabled:opacity-30 disabled:hover:text-blue-400 transition-colors"
//                             >
//                                 <Send className="w-5 h-5" />
//                             </button>
//                         </form>
//                     </div>
//                 </div>

//             </div>
//         </div>
//     );
// };

// export default WeatherAgentPage;

import { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    addUserMessage,
    fetchAgentResponse,
    clearChat,
    fetchChatHistory,
    startNewSession,
    loadSession,
    fetchSessionLog,
    removeSessionLog
} from '../redux/chatSlice';
import { Mic, MicOff, Send, Cpu, Globe, Terminal, CloudRain, Wind, Zap, Trash2, PlusCircle, History, X } from 'lucide-react';

const WeatherAgentPage = () => {
    const dispatch = useDispatch();

    // 1. DYNAMIC SESSION ID: Extract active sessionId along with messages and logs
    const { messages, isProcessing, sessionLogs, sessionId } = useSelector((state) => state.chat);

    const [inputQuery, setInputQuery] = useState('');
    const [isListening, setIsListening] = useState(false);

    // Unified state for the history drawer visibility
    const [showHistory, setShowHistory] = useState(false);
    const messagesEndRef = useRef(null);

    const suggestions = [
        { icon: <CloudRain className="w-4 h-4" />, text: "Will it rain in Indore tomorrow?" },
        { icon: <Wind className="w-4 h-4" />, text: "Current wind speed in Tokyo" },
        { icon: <Zap className="w-4 h-4" />, text: "Track severe storms near me" }
    ];

    // 2. BACKEND LOAD: Fetch all active session groups for the history drawer on component mount
    useEffect(() => {
        if (dispatch(fetchSessionLog)) {
            dispatch(fetchSessionLog());
        }
    }, [dispatch, sessionId]);

    // 3. DYNAMIC CONVERSATION LOAD: Fetch specific messages every time the active session changes
    useEffect(() => {
        if (sessionId) {
            dispatch(fetchChatHistory(sessionId));
        }
    }, [dispatch, sessionId]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isProcessing]);

    const handleSend = (e, overrideText = null) => {
        e?.preventDefault();
        const textToProcess = overrideText || inputQuery;

        if (!textToProcess.trim()) return;

        // Display user text via Redux state instantly
        dispatch(addUserMessage(textToProcess));
        setInputQuery('');
        setIsListening(false);

        // Fire payload utilizing the dynamic active sessionId
        dispatch(fetchAgentResponse({
            session_id: sessionId || "session_default",
            message: textToProcess
        }));
    };

    // CLEARS CURRENT CHAT & HIDES DRAWER
    const handleClearChat = () => {
        setShowHistory(false);
        dispatch(clearChat());
    };

    // 4. GENERATE NEW SESSION: Dispatch action to wipe message stack and assign a fresh UUID & HIDES DRAWER
    const handleNewChat = () => {
        setShowHistory(false);
        if (dispatch(startNewSession)) {
            dispatch(startNewSession());
        } else {
            dispatch(clearChat());
        }
    };

    // 5. SWITCH SESSION: Click handler to view past logs and fetch their target message trees
    const handleSelectSession = (id) => {
        if (dispatch(loadSession)) {
            dispatch(loadSession(id));
        } else {
            dispatch(fetchChatHistory(id));
        }
        setShowHistory(false); // Close the history panel right after selection
    };

    const toggleMic = () => setIsListening(!isListening);

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-slate-950 text-slate-200 font-sans p-6 lg:p-12 flex items-center justify-center relative overflow-hidden">

            {/* Global Background Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950 -z-10"></div>

            <div className="max-w-7xl w-full mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">

                {/* Left Side: Heading & Branding */}
                <div className="w-full lg:w-[450px] space-y-6 relative z-10 text-center lg:text-left">
                    <div className="inline-flex items-center px-4 py-2 bg-blue-500/10 rounded-full border border-blue-500/20 mx-auto lg:mx-0">
                        <Globe className="w-4 h-4 text-blue-400 mr-2" />
                        <span className="text-blue-300 text-sm font-medium tracking-wide uppercase">AI Assistant</span>
                    </div>

                    <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-200 to-blue-500 leading-tight">
                        Ask your queries with our Weather Assistant.
                    </h2>

                    <p className="text-slate-400 text-lg leading-relaxed">
                        Speak or type to interact with the Nexus Core. Get hyper-local forecasts, severe weather alerts, and deep atmospheric analyses in real-time.
                    </p>

                    <div className="grid grid-cols-2 gap-4 pt-4">
                        <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-2xl flex items-center gap-3">
                            <Mic className="w-6 h-6 text-cyan-400" />
                            <span className="text-sm font-medium text-slate-300">Voice Enabled</span>
                        </div>
                        <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-2xl flex items-center gap-3">
                            <Cpu className="w-6 h-6 text-blue-400" />
                            <span className="text-sm font-medium text-slate-300">Neural Processing</span>
                        </div>
                    </div>
                </div>

                {/* Right Side: Chatbox Container */}
                <div className="flex-1 w-full max-w-2xl h-[650px] flex flex-col bg-slate-900/60 backdrop-blur-2xl border border-slate-700/50 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden relative z-10">

                    {/* Chat Header with Action Buttons */}
                    <div className="p-4 border-b border-slate-700/50 flex items-center justify-between bg-slate-900/80">
                        <div className="flex items-center">
                            <Terminal className="w-5 h-5 text-cyan-400 mr-3" />
                            <span className="text-sm font-semibold tracking-widest text-slate-300 uppercase">Secure Terminal</span>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-1 sm:gap-2">
                            <button
                                onClick={handleNewChat}
                                className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-800 rounded-lg transition-colors"
                                title="New Chat"
                            >
                                <PlusCircle className="w-4 h-4" />
                            </button>
                            <button
                                onClick={handleClearChat}
                                className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-colors"
                                title="Clear Chat"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                            {/* TOGGLES THE DRAWER OPEN/CLOSED */}
                            <button
                                onClick={() => setShowHistory(prev => !prev)}
                                className="p-2 text-slate-400 hover:text-blue-400 hover:bg-slate-800 rounded-lg transition-colors"
                                title="Chat History"
                            >
                                <History className="w-4 h-4" />
                            </button>

                            <div className="ml-1 sm:ml-2 flex items-center gap-2 border-l border-slate-700 pl-3">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                <span className="text-xs text-slate-400 hidden sm:inline">Online</span>
                            </div>
                        </div>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-slate-800 relative">
                        {messages.length === 0 ? (
                            <div className="text-center text-slate-500 text-sm mt-20">
                                Terminal initialized. Awaiting queries...
                            </div>
                        ) : (
                            messages.map((msg) => (
                                <div key={msg.id || msg._id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[85%] rounded-2xl p-4 flex gap-4 ${msg.role === 'user'
                                        ? 'bg-blue-600/20 border border-blue-500/30 text-blue-100 rounded-tr-none'
                                        : 'bg-slate-800/60 border border-slate-700/50 text-slate-300 rounded-tl-none'
                                        }`}>
                                        {msg.role !== 'user' && (
                                            <div className="mt-1 flex-shrink-0">
                                                <Cpu className="w-5 h-5 text-cyan-400" />
                                            </div>
                                        )}
                                        <div>
                                            <p className="text-sm leading-relaxed">{msg.text || msg.message}</p>
                                            {msg.timestamp && (
                                                <span className="text-[10px] text-slate-500 mt-2 block font-mono">
                                                    {msg.timestamp}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}

                        {isProcessing && (
                            <div className="flex justify-start">
                                <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl rounded-tl-none p-4 flex items-center gap-3">
                                    <Cpu className="w-5 h-5 text-cyan-400 animate-pulse" />
                                    <div className="flex gap-1">
                                        <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                                        <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                                        <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />

                        {/* History Drawer Overlay */}
                        <div className={`absolute inset-y-0 right-0 w-full sm:w-80 bg-slate-950/95 backdrop-blur-md border-l border-slate-800 z-20 transform transition-transform duration-300 ease-in-out ${showHistory ? 'translate-x-0' : 'translate-x-full'
                            }`}>
                            <div className="p-6 h-full flex flex-col">
                                <div className="flex items-center justify-between mb-8">
                                    <h3 className="text-lg font-semibold text-slate-200 flex items-center gap-2">
                                        <History className="w-5 h-5 text-blue-400" />
                                        Session Logs
                                    </h3>
                                    <button onClick={() => setShowHistory(false)} className="p-2 text-slate-500 hover:text-white bg-slate-900 rounded-lg">
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>

                                <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-thin scrollbar-thumb-slate-800">
                                    {sessionLogs && sessionLogs.length > 0 ? (
                                        sessionLogs.map((item, idx) => (
                                            <div key={item.id || idx} className="relative group/log">
                                                {/* The Main Clickable Session Button */}
                                                <button
                                                    onClick={() => handleSelectSession(item.id)}
                                                    className={`w-full text-left p-4 pr-12 border rounded-xl transition-colors ${sessionId === item.id
                                                        ? 'bg-blue-500/10 border-blue-500/40 text-blue-200'
                                                        : 'bg-slate-900/50 border-slate-800 hover:border-blue-500/30 hover:bg-slate-800 text-slate-300'
                                                        }`}
                                                >
                                                    <p className="text-sm font-medium truncate">
                                                        {item.title || `Conversation ${item.id.slice(0, 5)}...`}
                                                    </p>
                                                    <span className="text-[10px] text-slate-500 mt-1 block font-mono">
                                                        {item.date || "Archived"}
                                                    </span>
                                                </button>

                                                {/* The Delete Hover Icon */}
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation(); // Prevents the main button from triggering when clicking the trash can
                                                        dispatch(removeSessionLog(item.id));
                                                    }}
                                                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-slate-500 hover:text-red-400 hover:bg-red-900/30 rounded-lg opacity-0 group-hover/log:opacity-100 transition-all"
                                                    title="Delete Session"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="text-sm text-slate-500 text-center mt-10">No past sessions found.</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Input & Suggestions Area */}
                    <div className="p-4 bg-slate-950/80 border-t border-slate-700/50 z-30">
                        {messages.length === 0 && (
                            <div className="flex flex-wrap gap-2 mb-4">
                                {suggestions.map((suggestion, idx) => (
                                    <button
                                        key={idx}
                                        onClick={(e) => handleSend(e, suggestion.text)}
                                        className="flex items-center gap-2 px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-blue-500/50 rounded-xl text-xs text-slate-300 transition-colors"
                                    >
                                        <span className="text-blue-400">{suggestion.icon}</span>
                                        {suggestion.text}
                                    </button>
                                ))}
                            </div>
                        )}

                        <form onSubmit={handleSend} className="relative flex items-center">
                            <div className="absolute inset-0 bg-slate-900 border border-slate-700 rounded-2xl -z-10"></div>

                            <button
                                type="button"
                                onClick={toggleMic}
                                className={`p-4 transition-colors rounded-l-2xl ${isListening
                                    ? 'bg-red-500/10 text-red-400 border-r border-red-500/20'
                                    : 'text-slate-400 hover:text-cyan-400 border-r border-slate-700'
                                    }`}
                            >
                                {isListening ? <Mic className="w-5 h-5 animate-pulse" /> : <MicOff className="w-5 h-5" />}
                            </button>

                            <input
                                type="text"
                                value={inputQuery}
                                onChange={(e) => setInputQuery(e.target.value)}
                                placeholder={isListening ? "Awaiting voice input..." : "Type your weather query..."}
                                className="flex-1 bg-transparent border-none py-4 px-4 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-0 text-sm"
                            />

                            <button
                                type="submit"
                                disabled={!inputQuery.trim() && !isListening}
                                className="p-4 text-blue-400 hover:text-blue-300 disabled:opacity-30 disabled:hover:text-blue-400 transition-colors"
                            >
                                <Send className="w-5 h-5" />
                            </button>
                        </form>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default WeatherAgentPage;