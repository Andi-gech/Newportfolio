import Terminal from "../Terminal";
import profile from "@/assets/profile.jpg";
import { Separator } from "@/components/ui/separator";
import { User, Code, Briefcase, MapPin, Calendar } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
export default function About() {
  return (
    <div className="p-4 md:p-6 space-y-6">
     
     
      <div className="relative rounded-lg overflow-hidden">
        <img 
          src={profile} 
          alt="Developer workspace" 
          className="w-full h-68 md:h-64 object-cover "
        />
        <div className="absolute inset-0 bg-gradient-to-r from-vscode-bg/90 to-transparent flex items-center">
          <div className="p-4 md:p-8 flex flex-col md:flex-row items-center gap-4 md:gap-6">
            <Avatar className="w-16 h-16 md:w-20 md:h-20 border-2 border-primary">
              <AvatarImage src={""} alt="Andualem Getachew" />
              <AvatarFallback className="text-xl md:text-2xl bg-primary text-primary-foreground">AG</AvatarFallback>
            </Avatar>
            <div className="text-center md:text-left">
              <h1 className="text-2xl md:text-4xl font-bold text-foreground mb-2">
                Andualem Getachew
              </h1>
              <p className="text-md md:text-xl text-primary mb-2">Full Stack Developer</p>
              <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-xs md:text-sm text-muted-foreground mb-4">
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 md:w-4 md:h-4" />
                 Bishoftu ,Ethiopia
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3 md:w-4 md:h-4" />
                  2+ years experience
                </div>
              </div>
              <p className="text-muted-foreground text-sm md:text-base max-w-lg">
                Passionate about creating innovative web solutions that make a difference. 
                Specializing in React, Node.js, and cloud technologies.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Separator />

      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Projects Completed", value: "10+", icon: Briefcase },
          { label: "Years Experience", value: "2+", icon: Calendar },
          { label: "Technologies", value: "12+", icon: Code },
          { label: "Happy Clients", value: "3+", icon: User }
        ].map((stat, index) => (
          <Card key={index} className="bg-vscode-editor border-border text-center hover:scale-105 transition-transform">
            <CardContent className="p-4">
              <stat.icon className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

   
      <Card className="bg-vscode-editor border-border">
        <CardHeader>
          <CardTitle className="text-vscode-function">// About Me</CardTitle>
        </CardHeader>
        <CardContent className="font-mono text-sm space-y-2">
          <div><span className="text-vscode-keyword">const</span> <span className="text-vscode-function">developer</span> = {`{`}</div>
          <div className="pl-4"><span className="text-vscode-selection">name:</span> <span className="text-vscode-string">"Andualem Getachew"</span>,</div>
          <div className="pl-4"><span className="text-vscode-selection">role:</span> <span className="text-vscode-string">"Full Stack Developer"</span>,</div>
          <div className="pl-4"><span className="text-vscode-selection">experience:</span> <span className="text-vscode-number">2</span>,</div>
          <div className="pl-4"><span className="text-vscode-selection">location:</span> <span className="text-vscode-string">"Bishoftu, Ethiopia"</span>,</div>
          <div className="pl-4"><span className="text-vscode-selection">passion:</span> [<span className="text-vscode-string">"Innovation"</span>, <span className="text-vscode-string">"Learning"</span>, <span className="text-vscode-string">"User Experience"</span>],</div>
          <div className="pl-4"><span className="text-vscode-selection">currentFocus:</span> <span className="text-vscode-string">"Building scalable web/mobile applications"</span></div>
          <div>{`};`}</div>
        </CardContent>
      </Card>

      <Terminal className="mt-6" />
    </div>
  )
}
