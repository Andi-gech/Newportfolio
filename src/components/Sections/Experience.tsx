import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import Experience_data from "@/data/experience.json"; // Assuming you have a JSON file with your experience data



export default function Experience() {
  return (
      <div className="p-6 space-y-8">
      <div className="flex items-center justify-between">
      <h2 className="text-2xl font-bold text-foreground">Professional Experience</h2>
      <Badge variant="secondary" className="bg-primary/10 text-primary">
        {Experience_data.length} Positions
      </Badge>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {Experience_data.map((exp, index) => (
        <Popover key={index}>
        <PopoverTrigger asChild>
          <Card className="bg-vscode-editor border-border hover:border-primary/70 transition-all duration-300 group cursor-pointer flex items-center shadow-lg hover:shadow-xl">
          <div className="flex-shrink-0 p-4">
            {exp.logo && (
            <img
            src={exp.logo}
            alt={exp.logo}
            
            className="w-16 h-16 object-contain rounded-lg border-2 border-primary shadow-md bg-white"
            />)
            }
          </div>
          <div className="flex-1">
            <CardHeader className="py-3 px-0">
            <CardTitle className="text-primary text-lg group-hover:text-vscode-function transition-colors">{exp.position}</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">{exp.company}</CardDescription>
            <div className="flex gap-2 mt-2 text-xs text-muted-foreground">
              <span className="px-2 py-1 rounded bg-primary/10 text-primary">{exp.type}</span>
              <span className="px-2 py-1 rounded bg-vscode-tab">{exp.duration}</span>
            </div>
            </CardHeader>
          </div>
          </Card>
        </PopoverTrigger>
        <PopoverContent side="bottom" className="w-80 p-4 rounded-lg shadow-xl bg-vscode-editor border border-primary/30">
          <div className="space-y-2">
          <h3 className="font-semibold text-primary mb-1">{exp.position} @ {exp.company}</h3>
          <p className="text-xs text-muted-foreground">{exp.description}</p>
          </div>
        </PopoverContent>
        </Popover>
      ))}
      </div>
    </div>
  )
}
