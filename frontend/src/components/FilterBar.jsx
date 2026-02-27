import React from "react";
import { Search, Filter } from "lucide-react";

export default function FilterBar({ search, setSearch, filterType, setFilterType }) {
  return (
    <div className="space-y-3">
      <label className="block">
        <span className="mb-2 block text-xs font-bold tracking-wide text-slate-600 uppercase">
          Search
        </span>
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-brand-400 focus-within:bg-white transition-colors">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            type="text"
            placeholder="Role or company..."
            className="w-full bg-transparent text-sm font-semibold text-slate-700 placeholder:text-slate-400 focus:outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </label>

      <label className="block">
        <span className="mb-2 block text-xs font-bold tracking-wide text-slate-600 uppercase">
          Job type
        </span>
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-brand-400 focus-within:bg-white transition-colors">
          <Filter className="h-5 w-5 text-slate-400" />
          <select
            className="w-full cursor-pointer bg-transparent text-sm font-semibold text-slate-700 focus:outline-none"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Internship">Internship</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
          </select>
        </div>
      </label>
    </div>
  );
}