import React from "react";
import { Search, SlidersHorizontal, Sparkles } from "lucide-react";

export default function FilterSection({ search, setSearch, filterType, setFilterType, isDarkMode }) {
  return (
    <div className="relative z-30 max-w-5xl mx-auto px-6">
      {/* Container with Glassmorphism and subtle border glow */}
      <div className={`
        relative p-2 flex flex-col md:flex-row items-center gap-3 transition-all duration-500
        rounded-[2.5rem] border backdrop-blur-2xl
        ${isDarkMode 
          ? "bg-slate-900/60 border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]" 
          : "bg-white/80 border-slate-200/60 shadow-[0_20px_50px_rgba(148,163,184,0.15)]"}
      `}>
        
        {/* Search Input Area */}
        <div className="flex flex-[1.5] items-center gap-4 px-6 py-3 w-full group">
          <Search 
            className={`transition-colors duration-300 ${isDarkMode ? "text-slate-500 group-focus-within:text-emerald-400" : "text-slate-400 group-focus-within:text-emerald-600"}`} 
            size={22} 
          />
          <input 
            type="text" 
            placeholder="Search roles or companies..." 
            className={`
              w-full bg-transparent focus:outline-none font-semibold text-lg
              ${isDarkMode ? "text-white placeholder:text-slate-600" : "text-slate-800 placeholder:text-slate-400"}
            `}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        {/* Aesthetic Divider */}
        <div className={`h-10 w-[1px] hidden md:block transition-colors ${isDarkMode ? "bg-white/10" : "bg-slate-200"}`}></div>

        {/* Custom Filter Selection */}
        <div className="flex items-center gap-4 px-6 py-3 w-full md:w-auto relative group">
          <SlidersHorizontal className="text-emerald-500" size={20} />
          <div className="relative">
            <select 
              className={`
                appearance-none bg-transparent focus:outline-none font-black text-sm uppercase tracking-widest cursor-pointer pr-4
                ${isDarkMode ? "text-slate-300" : "text-slate-600"}
              `}
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="All">All Tiers</option>
              <option value="Internship">Internships</option>
              <option value="Full-time">Graduate Roles</option>
            </select>
          </div>
        </div>

        {/* Action Button */}
        <button className={`
          w-full md:w-auto flex items-center justify-center gap-2 px-10 py-4 rounded-[1.8rem] font-black uppercase tracking-tighter transition-all duration-300
          ${isDarkMode 
            ? "bg-white text-black hover:bg-emerald-400 shadow-xl shadow-emerald-500/10" 
            : "bg-slate-900 text-white hover:bg-emerald-600 shadow-xl shadow-slate-900/20"}
          active:scale-95
        `}>
          <span>Find Match</span>
          <Sparkles size={16} />
        </button>
      </div>

      {/* Subtle bottom-center glow to anchor the component */}
      <div className={`
        absolute -bottom-4 left-1/2 -translate-x-1/2 w-1/2 h-8 blur-3xl opacity-20 pointer-events-none
        ${isDarkMode ? "bg-emerald-500" : "bg-blue-500"}
      `} />
    </div>
  );
}