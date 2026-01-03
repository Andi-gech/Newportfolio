
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { ExternalLink, Github } from "lucide-react";
import { Mail, Linkedin } from "lucide-react";
import { Download } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import resume  from "@/assets/resume.pdf";

export default function Contact() {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = resume;
    link.download = 'resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
   <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Get In Touch</h2>
        <Badge variant="secondary" className="bg-primary/10 text-primary">
          Available for work
        </Badge>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-vscode-editor border-border">
          <CardHeader>
            <CardTitle className="text-primary flex items-center gap-2">
              <Mail className="w-5 h-5" />
              Contact Information
            </CardTitle>
            <CardDescription>
              Let's connect and discuss opportunities
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {[
                { icon: Mail, label: "Email", value: "andi.fab23@gmail.com", href: "mailto:andi.fab23@gmail.com" },
                { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/andualem-getachew-", href: "https://linkedin.com/in/andualem-getachew-250a531a0/" },
                { icon: Github, label: "GitHub", value: "github.com/Andi-gech", href: "https://github.com/Andi-gech" }
              ].map((contact, index) => (
                <div key={index} className="flex items-center gap-3 p-3 rounded-lg hover:bg-vscode-tab transition-colors">
                  <contact.icon className="w-5 h-5 text-primary" />
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{contact.label}</p>
                    <a 
                      href={contact.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {contact.value}
                    </a>
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted-foreground" />
                </div>
              ))}
            </div>
            
            <Separator />
            
            <div className="flex gap-3">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button onClick={
                      () => window.open(`mailto:andi.fab23@gmail.com`, '_blank')
                    } className="flex-1" size="sm">
                      <Mail className="w-4 h-4 mr-2" />
                      Send Email
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Open email client</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button onClick={handleDownload} variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Resume
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Download PDF resume</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-vscode-editor border-border">
          <CardHeader>
            <CardTitle className="text-primary">Let's Build Something Amazing</CardTitle>
            <CardDescription>
              Ready to collaborate on your next project
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3 text-sm text-muted-foreground">
              <p>
                🚀 <strong>Current Availability:</strong> Open to new opportunities
              </p>
              <p>
                💼 <strong>Preferred Projects:</strong> Web applications, SaaS platforms, API development
              </p>
              {/* <p>
                🌍 <strong>Work Style:</strong> Remote-first, flexible with time zones
              </p> */}
              <p>
                ⚡ <strong>Response Time:</strong> Usually within 24 hours
              </p>
            </div>
            
            <Separator />
            
            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Why work with me?</h4>
              <div className="grid grid-cols-1 gap-2">
                {[
                  "Clean, maintainable code",
                  "Strong communication skills", 
                  "Agile development approach",
                  "Focus on user experience"
                ].map((point, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <span className="text-muted-foreground">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
