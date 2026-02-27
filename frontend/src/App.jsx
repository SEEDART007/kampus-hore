import React, { useMemo, useState, useEffect } from "react";
import Lottie from "lottie-react";
import animationData from "./assets/animationData.json";
import Design from "./assets/Design.json";
import { 
  GraduationCap, Bell, ChevronRight, 
  Sparkles, Zap, Search, ArrowUpRight,
  Globe, Briefcase, Command, Cpu,
  Sun, Moon
} from "lucide-react";

import JobCard from "./components/JobCard";
import FilterSection from "./components/FilterSection";

const jobsData = [
  { id: 1, title: "Frontend Developer Intern", company: "TechNova", location: "Remote", type: "Internship", description: "Collaborate with cross-functional teams to build high-quality web applications using modern React patterns." },
  { id: 2, title: "Backend Engineer", company: "CodeSphere", location: "New York, NY", type: "Full-time", description: "Design and implement scalable microservices and robust database architectures." },
  { id: 3, title: "UX Researcher", company: "DesignHive", location: "San Francisco, CA", type: "Part-time", description: "Conduct user interviews and synthesize feedback into actionable design improvements." },
  { id: 4, title: "Data Analyst", company: "Quantico", location: "Austin, TX", type: "Full-time", description: "Leverage big data tools to identify market trends and provide actionable business insights." },
  
];

export default function App() {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredJobs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return jobsData.filter((job) => {
      const matchesSearch = job.title.toLowerCase().includes(q) || job.company.toLowerCase().includes(q);
      const matchesType = filterType === "All" || job.type === filterType;
      return matchesSearch && matchesType;
    });
  }, [search, filterType]);

  return (
    <div className={`relative min-h-screen font-sans transition-colors duration-500 ${isDarkMode ? "bg-slate-950 text-white" : "bg-slate-50 text-slate-900"}`}>
      
      {/* --- DYNAMIC ANIMATED BACKGROUND --- */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Glow Orbs - Colors change based on theme */}
        <div className={`absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] transition-colors duration-700 ${isDarkMode ? "bg-emerald-900/20" : "bg-emerald-200/30"}`} />
        <div className={`absolute bottom-[10%] right-[-5%] w-[40%] h-[40%] rounded-full blur-[100px] transition-colors duration-700 ${isDarkMode ? "bg-blue-900/20" : "bg-blue-200/20"}`} />
        
        {/* Responsive Grid */}
        <div className={`absolute inset-0 [background-size:32px_32px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 ${isDarkMode ? "bg-[radial-gradient(#1e293b_1px,transparent_1px)]" : "bg-[radial-gradient(#e2e8f0_1px,transparent_1px)]"}`} />
      </div>

      {/* --- NAVIGATION --- */}
      <nav className={`fixed top-0 z-[100] w-full transition-all duration-500 ${
        isScrolled 
          ? `border-b backdrop-blur-xl py-3 ${isDarkMode ? "border-slate-800 bg-slate-950/70" : "border-slate-200/40 bg-white/60"}` 
          : "bg-transparent py-6"
      }`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all group-hover:rotate-3 shadow-lg ${isDarkMode ? "bg-emerald-600 text-white shadow-emerald-900/20" : "bg-slate-900 text-white shadow-slate-200"}`}>
              <Cpu size={20} strokeWidth={2.5} />
            </div>
            <span className={`text-xl font-bold tracking-tight transition-colors ${isDarkMode ? "text-white" : "text-slate-900"}`}>
              Kampus<span className="text-emerald-500">Hire</span>
            </span>
          </div>
          
          <div className={`hidden items-center gap-10 text-[13px] font-bold tracking-tight md:flex transition-colors ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
            <a href="#" className="hover:text-emerald-500 transition-colors">Opportunities</a>
            <a href="#" className="hover:text-emerald-600 transition-colors">Pathways</a>
            <a href="#" className="hover:text-emerald-600 transition-colors">Insights</a>
          </div>

          <div className="flex items-center gap-4">
            {/* THEME TOGGLE BUTTON */}
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2.5 rounded-xl border transition-all ${isDarkMode ? "border-slate-800 bg-slate-900 text-yellow-400 hover:bg-slate-800" : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"}`}
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            
            <button className={`hidden text-[13px] font-bold md:block transition-colors ${isDarkMode ? "text-slate-400 hover:text-white" : "text-slate-600 hover:text-slate-900"}`}>Login</button>
            <button className={`rounded-xl px-6 py-2.5 text-[13px] font-bold text-white transition-all active:scale-95 ${isDarkMode ? "bg-emerald-600 hover:bg-emerald-500" : "bg-slate-900 hover:bg-emerald-600"}`}>
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <header className="relative z-10 pt-48 pb-12 text-center">
        <div className="mx-auto max-w-5xl px-8">
          <div className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest mb-8 shadow-sm transition-all ${isDarkMode ? "border-slate-800 bg-slate-900/50 text-slate-400" : "border-slate-200 bg-white/50 text-slate-500"}`}>
            <Sparkles size={12} className="text-emerald-500" /> Connecting students with the Fortune 500
          </div>
          
          <h1 className="text-6xl font-black tracking-tight sm:text-8xl leading-[1] mb-8 transition-colors">
            The future of work <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-blue-500">is already here.</span>
          </h1>
          
          <p className={`mx-auto max-w-2xl text-lg font-medium leading-relaxed mb-12 transition-colors ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
            A minimalist workspace for elite student talent. Skip the generic boards and apply directly to curated roles that match your academic trajectory.
          </p>

          <div className={`flex justify-center gap-12 border-y py-8 transition-colors ${isDarkMode ? "border-slate-800/60" : "border-slate-200/60"}`}>
            <div className="text-center">
              <p className="text-3xl font-black">4.8k</p>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Monthly Roles</p>
            </div>
            <div className={`h-12 w-px ${isDarkMode ? "bg-slate-800/60" : "bg-slate-200/60"}`} />
            <div className="text-center">
              <p className="text-3xl font-black">24h</p>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Response Avg</p>
            </div>
          </div>
        </div>
      </header>

      {/* --- FILTER & CONTENT --- */}
      <section className="relative z-20 pb-24">
        <div className="mx-auto max-w-7xl px-8">
          <div className="relative -mt-10 mb-20">
            <FilterSection search={search} setSearch={setSearch} filterType={filterType} setFilterType={setFilterType} isDarkMode={isDarkMode} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-8">
              <div className="mb-10 flex items-center justify-between">
                <h2 className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-500">Curation Feed</h2>
                <div className={`h-[1px] flex-1 mx-6 ${isDarkMode ? "bg-slate-800" : "bg-slate-200/60"}`}></div>
              </div>

              <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
                {filteredJobs.length > 0 ? (
                  filteredJobs.map((job) => <JobCard key={job.id} job={job} isDarkMode={isDarkMode} />)
                ) : (
                  <div className={`col-span-full py-20 text-center border-2 border-dashed rounded-[2rem] ${isDarkMode ? "border-slate-800" : "border-slate-200"}`}>
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-xs italic">Zero matches found</p>
                  </div>
                )}
              </div>
            </div>

            <aside className="lg:col-span-4 flex flex-col items-center justify-center gap-8">
  <div className="w-full max-w-xs">
    <Lottie
      animationData={animationData}
      className="w-full h-auto"
      // style={{ filter: isDarkMode ? 'invert(1) brightness(2)' : 'none' }}
    />
  </div>

  <div className="w-full max-w-xs">
    <Lottie
      animationData={Design}
      className="w-full h-auto"
      // style={{ filter: isDarkMode ? 'invert(1) brightness(2)' : 'none' }}
    />
  </div>
</aside>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className={`relative z-10 border-t py-12 transition-colors ${isDarkMode ? "border-slate-800" : "border-slate-200/50"}`}>
        <div className="mx-auto max-w-7xl px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 text-slate-500">
            <Cpu size={18} />
            <span className="text-[10px] font-black uppercase tracking-[0.4em]">KampusHire.Studio</span>
          </div>
          <div className="flex gap-10 text-[11px] font-bold uppercase tracking-widest text-slate-500">
            <a href="#" className="hover:text-emerald-500 transition-colors">Safety</a>
            <a href="#" className="hover:text-emerald-500 transition-colors">Press</a>
            <a href="#" className="hover:text-emerald-600 transition-colors">API</a>
          </div>
        </div>
      </footer>
    </div>
  );
}