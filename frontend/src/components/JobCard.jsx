import React from "react";
import {
  MapPin,
  Clock,
  Building2,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

const JobCard = ({ job, isDarkMode }) => {
  return (
    <div
      className={`
        group flex flex-col justify-between
        rounded-3xl p-6 border transition-all duration-500
        hover:-translate-y-2 hover:shadow-2xl
        ${
          isDarkMode
            ? "bg-[#0B0F1A] border-white/10 hover:border-emerald-500/40"
            : "bg-white border-slate-200 hover:border-emerald-400/40"
        }
      `}
    >
      {/* ================= HEADER ================= */}
      <div>
        <div className="flex items-center justify-between mb-6">
          
          {/* Left Section (Logo + Company Info) */}
          <div className="flex items-center gap-4">
            
            {/* Logo Box */}
            <div
              className={`
                flex h-12 w-12 shrink-0 items-center justify-center 
                rounded-2xl
                ${
                  isDarkMode
                    ? "bg-white/10 text-emerald-400"
                    : "bg-slate-100 text-slate-800"
                }
              `}
            >
              {job.logo ? (
                <img
                  src={job.logo}
                  alt={job.company}
                  className="h-8 w-8 object-contain"
                />
              ) : (
                <Building2 size={22} strokeWidth={1.8} />
              )}
            </div>

            {/* Company Text */}
            <div className="flex flex-col justify-center leading-tight">
              <p
                className={`text-sm font-semibold ${
                  isDarkMode ? "text-slate-300" : "text-slate-700"
                }`}
              >
                {job.company}
              </p>

              <div className="flex items-center gap-1 mt-1 text-xs text-emerald-500 font-medium">
                <ShieldCheck size={12} />
                Verified Partner
              </div>
            </div>
          </div>

          {/* Job Type Badge */}
          <span
            className={`
              text-xs font-medium px-3 py-1 rounded-full
              ${
                isDarkMode
                  ? "bg-emerald-500/10 text-emerald-400"
                  : "bg-emerald-50 text-emerald-600"
              }
            `}
          >
            {job.type}
          </span>
        </div>

        {/* ================= JOB INFO ================= */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold tracking-tight mb-2 group-hover:text-emerald-500 transition-colors">
            {job.title}
          </h3>

          <p
            className={`text-sm leading-relaxed line-clamp-2 ${
              isDarkMode ? "text-slate-400" : "text-slate-600"
            }`}
          >
            {job.description}
          </p>
        </div>
      </div>

      {/* ================= FOOTER ================= */}
      <div
        className={`pt-4 border-t flex items-center justify-between ${
          isDarkMode ? "border-white/10" : "border-slate-200"
        }`}
      >
        {/* Location + Time */}
        <div className="flex items-center gap-4 text-xs font-medium text-slate-400">
          <div className="flex items-center gap-1">
            <MapPin size={14} />
            {job.location}
          </div>

          <div className="flex items-center gap-1">
            <Clock size={14} />
            2d ago
          </div>
        </div>

        {/* CTA */}
        <button
          className={`
            flex items-center gap-1 px-4 py-2 rounded-full text-xs font-semibold
            transition-all duration-300
            ${
              isDarkMode
                ? "bg-emerald-500 text-slate-900 hover:bg-emerald-400"
                : "bg-slate-900 text-white hover:bg-emerald-600"
            }
          `}
        >
          View
          <ArrowUpRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default JobCard;