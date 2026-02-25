function SkillCard({ name, level }) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (level / 100) * circumference;

  return (
    <div className="group relative bg-gray-900 border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center transition-all duration-300 hover:scale-[1.06] glow-pulse shadow-lg shadow-black/30">
      
      {/* Tooltip */}
      <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-95 group-hover:scale-100">
        <div className="bg-black text-white text-xs px-3 py-1 rounded-md border border-white/10">
          {name} proficiency
        </div>
      </div>

      {/* Circular Progress */}
      <div className="relative w-24 h-24 mb-4">
        <svg className="w-full h-full -rotate-90">
          <circle
            cx="48"
            cy="48"
            r={radius}
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="8"
            fill="none"
          />
          <circle
            cx="48"
            cy="48"
            r={radius}
            stroke="#f97316"
            strokeWidth="8"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-700 ease-out"
          />
        </svg>

        <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-white">
          {level}%
        </span>
      </div>

      {/* Skill Name */}
      <h3 className="text-lg font-medium text-white text-center tracking-wide">
        {name}
      </h3>
    </div>
  );
}

export default SkillCard;