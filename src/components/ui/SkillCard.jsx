function SkillCard({ name, level }) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (level / 100) * circumference;

  return (
    <div className="group relative flex flex-col items-center justify-center transition-all duration-500 hover:-translate-y-2">
      
      {/* 1. Floating Tooltip */}
      <div className="absolute -top-12 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100 pointer-events-none z-20">
        <div className="bg-black/80 backdrop-blur-sm text-white text-[10px] px-3 py-1 rounded-md border border-orange-500/20 whitespace-nowrap uppercase tracking-widest shadow-xl">
          {name} proficiency
        </div>
      </div>

      {/* 2. Circular Progress Ring */}
      <div className="relative w-24 h-24 mb-4 flex items-center justify-center">
        
        {/* Glow Effect (Behind the circle, only visible on hover) */}
        <div className="absolute inset-0 bg-orange-500/0 group-hover:bg-orange-500/20 rounded-full blur-2xl transition-all duration-500 scale-50 group-hover:scale-110" />

        <svg className="absolute w-full h-full -rotate-90 drop-shadow-[0_0_0px_rgba(249,115,22,0)] group-hover:drop-shadow-[0_0_8px_rgba(249,115,22,0.6)] transition-all duration-500" viewBox="0 0 96 96">
          {/* Background Track */}
          <circle
            cx="48"
            cy="48"
            r={radius}
            stroke="rgba(255, 255, 255, 0.05)" 
            strokeWidth="5"
            fill="none"
          />
          {/* Progress Bar (Orange) */}
          <circle
            cx="48"
            cy="48"
            r={radius}
            stroke="#f97316"
            strokeWidth="7"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Percentage Label */}
        <span className="text-sm font-black text-white group-hover:text-orange-500 transition-colors duration-300">
          {level}%
        </span>
      </div>

      {/* 3. Skill Name */}
      <h3 className="text-[10px] uppercase tracking-[0.25em] font-bold text-gray-500 group-hover:text-white transition-colors duration-300">
        {name}
      </h3>
    </div>
  );
}

export default SkillCard;
