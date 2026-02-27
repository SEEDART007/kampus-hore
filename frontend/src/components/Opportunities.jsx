import React, { useMemo } from "react";
import { 
  Search, 
  LayoutGrid, 
  List, 
  ArrowUpRight, 
  SlidersHorizontal,
  ChevronDown,
  Sparkles
} from "lucide-react";
import JobCard from "./JobCard";
import Lottie from "lottie-react";

// Assuming you pass these as props or import them
export default function Opportunities({ 
  jobsData, 
  search, 
  setSearch, 
  filterType, 
  setFilterType, 
  isDarkMode,
  roadmapAnimation // The Lottie JSON you mentioned
}) {

  const filteredJobs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return jobsData.filter((job) => {
      const matchesSearch = job.title.toLowerCase().includes(q) || job.company.toLowerCase().includes(q);
      const matchesType = filterType === "All" || job.type === filterType;
      return matchesSearch && matchesType;
    });
  }, [search, filterType, jobsData]);

  return (
    <div className={`min-h-screen pt-32 pb-20 transition-colors duration-500 ${isDarkMode ? "bg-[#050505]" : "bg-slate-50"}`}>
      <div className="mx-auto max-w-7xl px-8">
        
        {/* --- HEADER & STATS --- */}
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-5xl font-black tracking-tighter mb-4">
              OPEN <span className="text-emerald-500">ROLES</span>
            </h1>
            <p className={`text-sm font-medium ${isDarkMode ? "text-slate-500" : "text-slate-400"}`}>
              Showing {filteredJobs.length} curated opportunities for your profile.
            </p>
          </div>
          
          <div className="flex items-center gap-3">
             <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-[10px] font-black uppercase tracking-widest ${isDarkMode ? "border-white/5 bg-white/5 text-emerald-400" : "border-slate-200 bg-white text-slate-600"}`}>
               <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
               Live Feed
             </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* --- MAIN FEED --- */}
          <main className="lg:col-span-8 space-y-8">
            
            {/* SEARCH & LAYOUT TOGGLE */}
            <div className={`flex items-center justify-between p-2 rounded-[1.5rem] border transition-all ${isDarkMode ? "bg-white/5 border-white/5" : "bg-white border-slate-200 shadow-sm"}`}>
              <div className="flex items-center gap-3 px-4 flex-1">
                <Search size={18} className="text-slate-500" />
                <input 
                  type="text" 
                  placeholder="Search by title, company, or tech..."
                  className="bg-transparent border-none outline-none text-sm w-full font-medium"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="flex gap-1">
                <button className={`p-2.5 rounded-xl ${isDarkMode ? "bg-emerald-500 text-black" : "bg-slate-900 text-white"}`}>
                  <LayoutGrid size={18} />
                </button>
                <button className={`p-2.5 rounded-xl transition-colors ${isDarkMode ? "hover:bg-white/10 text-slate-500" : "hover:bg-slate-100 text-slate-400"}`}>
                  <List size={18} />
                </button>
              </div>
            </div>

            {/* JOB GRID */}
            <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job) => (
                  <JobCard key={job.id} job={job} isDarkMode={isDarkMode} />
                ))
              ) : (
                <div className={`col-span-full py-24 text-center border-2 border-dashed rounded-[3rem] ${isDarkMode ? "border-white/5" : "border-slate-200"}`}>
                   <div className="max-w-xs mx-auto opacity-40 grayscale group-hover:grayscale-0 transition-all">
                      {/* <Lottie animationData={roadmapAnimation} loop={true} className="h-32 w-32 mx-auto mb-4" /> */}
                   </div>
                   <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-30">No matches in this sector</p>
                </div>
              )}
            </div>
          </main>

          {/* --- SIDEBAR --- */}
          <aside className="lg:col-span-4 space-y-8">
            
            {/* SMART FILTERS */}
            <div className={`p-8 rounded-[2.5rem] border transition-all ${isDarkMode ? "bg-white/[0.02] border-white/5" : "bg-white border-slate-100 shadow-sm"}`}>
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-6 flex items-center justify-between">
                Filters <SlidersHorizontal size={14} className="text-emerald-500" />
              </h4>
              
              <div className="space-y-4">
                <div className="group cursor-pointer">
                  <label className="text-[10px] font-bold uppercase tracking-widest opacity-40 mb-2 block">Commitment</label>
                  <div className={`flex items-center justify-between p-3 rounded-xl border transition-all ${isDarkMode ? "border-white/5 hover:border-emerald-500/50" : "border-slate-100 hover:border-emerald-200"}`}>
                    <select 
                      className="bg-transparent outline-none text-xs font-bold w-full cursor-pointer appearance-none"
                      value={filterType}
                      onChange={(e) => setFilterType(e.target.value)}
                    >
                      <option value="All">All Tiers</option>
                      <option value="Internship">Internships</option>
                      <option value="Full-time">Full-time</option>
                      <option value="Part-time">Part-time</option>
                    </select>
                    <ChevronDown size={14} className="opacity-40" />
                  </div>
                </div>
              </div>
            </div>

            {/* UPGRADE CARD WITH LOTTIE */}
            <div className={`relative p-8 rounded-[2.5rem] overflow-hidden group transition-all duration-700 ${isDarkMode ? "bg-emerald-600 text-white shadow-[0_20px_40px_rgba(16,185,129,0.2)]" : "bg-slate-900 text-white shadow-xl"}`}>
              <div className="absolute -right-6 -bottom-6 w-32 h-32 opacity-20 transition-transform group-hover:scale-125">
                 {/* <Lottie animationData={roadmapAnimation} loop={true} style={{ filter: 'brightness(2)' }} /> */}
              </div>
              
              <div className="relative z-10">
                <div className="h-10 w-10 rounded-xl bg-white/20 flex items-center justify-center mb-6">
                  <Sparkles size={20} className="text-white" />
                </div>
                <h5 className="text-xl font-black tracking-tight leading-tight mb-4">
                  Boost your <br/>visibility by 4x.
                </h5>
                <p className="text-[11px] font-medium opacity-80 mb-6 leading-relaxed">
                  Our Pro algorithm places your applications at the top of the recruiter's desk.
                </p>
                <button className={`w-full py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${isDarkMode ? "bg-white text-emerald-600 hover:bg-slate-100" : "bg-emerald-500 text-white hover:bg-emerald-400"}`}>
                   Join Pro Tier
                </button>
              </div>
            </div>
            
          </aside>
        </div>
      </div>
    </div>
  );
}