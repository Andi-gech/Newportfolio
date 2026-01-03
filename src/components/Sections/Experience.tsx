import Experience_data from "@/data/experience.json"; // Assuming you have a JSON file with your experience data

export default function Experience() {
  return (
      <div className="p-6 space-y-8">
      <div className="flex items-center justify-between">
      <h2 className="text-2xl font-bold text-gradient">Professional Experience</h2>
      <span className="px-2.5 py-0.5 text-xs font-semibold bg-primary/10 text-primary rounded-full border border-primary/20">
        {Experience_data.length} Positions
      </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {Experience_data.map((exp, index) => (
        <div key={index} className="group relative">
          <div className="bg-vscode-editor/50 backdrop-blur-md border border-white/10 rounded-xl p-5 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_-5px_rgba(124,58,237,0.3)] h-full flex flex-col">
          <div className="flex items-start gap-4 mb-4">
            {exp.logo && (
            <div className="p-2 bg-white rounded-lg shadow-sm">
              <img
              src={exp.logo}
              alt={exp.logo}
              className="w-12 h-12 object-contain"
              />
            </div>
            )}
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-bold text-primary group-hover:text-purple-400 transition-colors truncate">{exp.position}</h3>
              <p className="text-sm text-muted-foreground font-medium">{exp.company}</p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="px-2 py-1 text-[10px] rounded bg-primary/10 text-primary font-medium border border-primary/10">{exp.type}</span>
            <span className="px-2 py-1 text-[10px] rounded bg-vscode-tab/50 text-muted-foreground border border-white/5">{exp.duration}</span>
          </div>

          <div className="mt-auto pt-4 border-t border-white/5">
            <p className="text-xs text-muted-foreground leading-relaxed line-clamp-4 group-hover:line-clamp-none transition-all duration-300">
              {exp.description}
            </p>
          </div>
          </div>
        </div>
      ))}
      </div>
    </div>
  )
}
