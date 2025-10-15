import { useState } from "react";
import { User, Code, Briefcase, Mail, SheetIcon, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import Education from "@/components/Sections/Education";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

import { Menu } from "lucide-react";

import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import About from "../Sections/About";
import Skills from "../Sections/Skills";
import Projects from "../Sections/Projects";
import Contact from "../Sections/Contact";
import Experience from "../Sections/Experience";

const App = () => {
  const [activeSection, setActiveSection] = useState("about");

  const renderContent = () => {
    switch (activeSection) {
      case "about":
        return <About />;
      case "skills":
        return <Skills />;
      case "projects":
        return <Projects />;
      case "contact":
        return <Contact />;
      case "certificates":
        return <Education />;
      case "experience":
        return <Experience />;

      default:
        return <About />;
    }
  };

  const MobileNavMenu = () => (
    <Sheet>
      <SheetTrigger asChild className="sm:hidden fixed top-[65px] right-4 z-50">
        <Button className="rounded-full" variant={"outline"} size="icon">
          <Menu className="w-6 h-6" />
        </Button>
      </SheetTrigger>
      <SheetIcon className="hidden" />

      <SheetContent
        side="left"
        className=" border-r border-border  h-[95%] w-[18%] sm:w-64  top-[42px]"
      >
        <div className="flex w-16 bg-vscode-sidebar border-border flex-col items-center py-4 space-y-4">
          {[
            { id: "about", icon: User, label: "About" },
            { id: "skills", icon: Code, label: "Skills" },

            { id: "certificates", icon: Award, label: "Certificates" },
            { id: "projects", icon: Briefcase, label: "Projects" },
            { id: "experience", icon: Briefcase, label: "Experience" },
            { id: "contact", icon: Mail, label: "Contact" },
          ].map((item) => (
            <Popover key={item.id}>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`w-12 h-12 p-0 transition-all duration-200 ${
                    activeSection === item.id
                      ? "bg-primary text-primary-foreground scale-110"
                      : "text-muted-foreground hover:text-foreground hover:bg-vscode-tab"
                  }`}
                  onClick={() => setActiveSection(item.id)}
                >
                  <item.icon className="w-5 h-5" />
                </Button>
              </PopoverTrigger>
              <PopoverContent side="right" className="px-2 w-fit py-1 text-sm">
                {item.label}
              </PopoverContent>
            </Popover>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
  return (
    <TooltipProvider>
      <div className=" h-full  pb-[50px] flex flex-col sm:flex-row">
        <div className="hidden sm:flex w-16 bg-vscode-sidebar border-r border-border flex-col items-center py-4 space-y-4">
          {[
            { id: "about", icon: User, label: "About" },
            { id: "skills", icon: Code, label: "Skills" },
            { id: "projects", icon: Briefcase, label: "Projects" },
            { id: "certificates", icon: Award, label: "Certificates" },
            { id: "experience", icon: Briefcase, label: "Experience" },
            { id: "contact", icon: Mail, label: "Contact" },
          ].map((item) => (
            <Tooltip key={item.id}>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`w-12 h-12 p-0 transition-all duration-200 ${
                    activeSection === item.id
                      ? "bg-primary text-primary-foreground scale-110"
                      : "text-muted-foreground hover:text-foreground hover:bg-vscode-tab"
                  }`}
                  onClick={() => setActiveSection(item.id)}
                >
                  <item.icon className="w-5 h-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p>{item.label}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
        {MobileNavMenu()}

        <div className="flex-1 overflow-y-auto pb-16 sm:pb-0">
          <div className="animate-fade-in">{renderContent()}</div>
        </div>
      </div>
    </TooltipProvider>
  );
};

export default App;
