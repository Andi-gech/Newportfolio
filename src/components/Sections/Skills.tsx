
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import skills from "@/data/skills.json"; 
import technologies from "@/data/technologies.json"; 
export default function Skills() {
  return (
      <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Technical Skills</h2>
        <Badge variant="secondary" className="bg-primary/10 text-primary">
          8 Core Technologies
        </Badge>
      </div>
      
      <Tabs defaultValue="skills" className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-vscode-tab">
          <TabsTrigger value="skills" className="data-[state=active]:bg-vscode-editor">Skill Levels</TabsTrigger>
          <TabsTrigger value="technologies" className="data-[state=active]:bg-vscode-editor">Technologies</TabsTrigger>
        </TabsList>
        
        <TabsContent value="skills" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill) => (
              <Card key={skill.name} className="bg-vscode-editor border-border">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-foreground font-medium">{skill.name}</span>
                      <Badge variant="outline" className="text-xs">
                        {skill.category}
                      </Badge>
                    </div>
                    <span className="text-sm text-muted-foreground">{skill.level}%</span>
                  </div>
                  <Progress value={skill.level} className="h-2" />
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="technologies" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(technologies).map(([category, techs]) => (
              <Card key={category} className="bg-vscode-editor border-border">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg text-primary">{category}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    {techs.map((tech) => (
                      <Badge key={tech} variant="secondary" className="bg-vscode-tab text-foreground">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
