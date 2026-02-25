function ServiceCard({ title, description }) {
  return (
    <div className="bg-gray-900 border border-white/10 rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-black/30">
      <div className="mb-4">
        <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-500 font-bold">
          ✦
        </div>
      </div>

      <h3 className="text-lg font-semibold text-white mb-2">
        {title}
      </h3>

      <p className="text-gray-400 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}

export default ServiceCard;