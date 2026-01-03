import { useState } from "react";
import {
  Folder,
  File,
  ChevronRight,
  ChevronDown,
  X,
  Minus,
  Square,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import App from "./files/App";
import { ModeToggle } from "./mode-toggle";
import profile from "../assets/profile.jpg";

import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import Package from "./files/Package";
import Css from "./files/CssFile";
import Readme from "./files/Readme";
import Resumepdf from "./files/Resumepdf";
import me from "../assets/profile3.jpg";

import { fileStructure } from "@/data/FileStructure";
import type { FileItem, Tab, VSCodeLayoutProps } from "@/lib/types";
import About from "./Sections/About";
import Skills from "./Sections/Skills";
import Projects from "./Sections/Projects";
import Contact from "./Sections/Contact";
import MainFile from "./files/MainFile";
import Comment from "./files/Comment";

const VSCodeLayout = ({ children }: VSCodeLayoutProps) => {
  const [activeTab, setActiveTab] = useState("App.tsx");
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(
    new Set(["src", "components"])
  );
  const [openTabs, setOpenTabs] = useState<Tab[]>([
    { id: "App.tsx", name: "App.tsx", content: children },
  ]);

  const toggleFolder = (path: string) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(path)) {
      newExpanded.delete(path);
    } else {
      newExpanded.add(path);
    }
    setExpandedFolders(newExpanded);
  };

  const openTab = (name: string, content: React.ReactNode) => {
    const existingTab = openTabs.find((tab) => tab.name === name);
    if (!existingTab) {
      setOpenTabs([...openTabs, { id: name, name, content }]);
    }
    setActiveTab(name);
  };

  const closeTab = (tabId: string) => {
    const newTabs = openTabs.filter((tab) => tab.id !== tabId);
    setOpenTabs(newTabs);
    if (activeTab === tabId && newTabs.length > 0) {
      setActiveTab(newTabs[0].id);
    }
  };

  const renderFileTree = (items: FileItem[], depth = 0, parentPath = "") => {
    return items.map((item, index) => {
      const itemPath = parentPath ? `${parentPath}/${item.name}` : item.name;
      const isExpanded = expandedFolders.has(itemPath);

      return (
        <div key={`${itemPath}-${index}`} className="select-none">
          <div
            className={cn(
              "flex items-center gap-1 py-1 px-2 hover:bg-vscode-tab cursor-pointer text-sm",
              "transition-colors duration-150"
            )}
            style={{ paddingLeft: `${depth * 12 + 8}px` }}
            onClick={() => {
              if (item.type === "folder") {
                toggleFolder(itemPath);
              } else {
                openTab(item.name, item.content);
              }
            }}
          >
            {item.type === "folder" ? (
              <>
                {isExpanded ? (
                  <ChevronDown className="w-3 h-3 text-muted-foreground" />
                ) : (
                  <ChevronRight className="w-3 h-3 text-muted-foreground" />
                )}
                <Folder className="w-4 h-4 text-vscode-keyword" />
              </>
            ) : (
              <>
                <span className="w-3" />
                {item.icon}
              </>
            )}
            <span className="text-foreground">{item.name}</span>
          </div>
          {item.type === "folder" && item.children && isExpanded && (
            <div>{renderFileTree(item.children, depth + 1, itemPath)}</div>
          )}
        </div>
      );
    });
  };
  const renderFileContent = () => {
    switch (activeTab) {
      case "App.tsx":
        return <App />;
      case "About.tsx":
        return (
          <div className="flex-1 bg-vscode-editor overflow-scroll">
            <About />
          </div>
        );
      case "Skills.tsx":
        return <Skills />;
      case "Projects.tsx":
        return (
          <div className="flex-1 bg-vscode-editor overflow-scroll">
            <Projects />
          </div>
        );
      case "Contact.tsx":
        return (
          <div className="flex-1 bg-vscode-editor overflow-scroll">
            <Contact />
          </div>
        );
      case "profile.jpg":
        return (
          <div className="flex-1 bg-vscode-editor overflow-hidden">
            <img
              src={profile}
              alt="Profile"
              className="w-full object-center h-full object-contain"
            />
          </div>
        );
      case "resume.pdf":
        return <Resumepdf />;
      case "README.md":
        return <Readme />;
      case "me.jpg":
        return (
          <div className="flex-1 bg-vscode-editor overflow-hidden">
            <img
              src={me}
              alt="Me"
              className="w-full object-center h-full object-contain"
            />
          </div>
        );

      case "main.tsx":
        return <MainFile />;
      case "comments.md":
        return <Comment />;
      case "package.json":
        return <Package />;
      case "index.css":
        return <Css />;
      default:
        return (
          <div className="p-4">
            Select a file to view content. Or just stare at the screen and
            pretend you're working. 🤓
          </div>
        );
    }
  };
  return (
    <div className="h-svh   bg-vscode-bg  text-foreground flex flex-col">
      <div className=" bg-vscode-sidebar border-b border-border flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-destructive"></div>
            <div className="w-3 h-3 rounded-full bg-vscode-number"></div>
            <div className="w-3 h-3 rounded-full bg-vscode-string"></div>
          </div>
          <span className="text-sm lg:hidden text-muted-foreground ml-4">
            Portfolio - Vs Code
          </span>
          <span className="text-sm hidden lg:inline text-muted-foreground ml-4">
            Portfolio - Visual Studio Code
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="w-8 h-6 p-0 hover:bg-vscode-tab"
          >
            <Minus className="w-3 h-3" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="w-8 h-6 p-0 hover:bg-vscode-tab"
          >
            <Square className="w-3 h-3" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="w-8 h-6 p-0 hover:bg-destructive"
          >
            <X className="w-3 h-3" />
          </Button>
        </div>
      </div>

      <div className="flex flex-1 flex-col md:flex-row overflow-hidden">
        <Sheet>
          <SheetTrigger
            asChild
            className="sm:hidden fixed top-[0px] left-0 z-50"
          >
            <Button
              className="rounded-full"
              variant={"ghost"}
              size="icon"
            ></Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64">
            <div className="p-4 bg-vscode-editor h-full overflow-y-auto">
              {renderFileTree(fileStructure)}
            </div>
          </SheetContent>
        </Sheet>
        <div className="hidden md:flex w-64 bg-vscode-sidebar border-r border-border flex-col">
          <div className="h-12 flex items-center px-4 border-b border-border">
            <span className="text-sm font-medium">EXPLORER</span>
          </div>

          <div className="flex-1 ">{renderFileTree(fileStructure)}</div>
        </div>

        <div className="flex-1  flex flex-col overflow-hidden">
          <div className="h-10 bg-vscode-tab border-b border-border flex items-center">
            {openTabs.map((tab) => (
              <div
                key={tab.id}
                className={cn(
                  "flex items-center  gap-2 px-3 h-[50px] border-r border-border cursor-pointer",
                  "hover:bg-vscode-editor transition-colors duration-150",
                  activeTab === tab.id ? "bg-vscode-editor" : "bg-vscode-tab"
                )}
                onClick={() => setActiveTab(tab.id)}
              >
                <File className="w-4 h-4 text-vscode-function" />
                <span className="text-sm">{tab.name}</span>
                {tab.modified && (
                  <div className="w-2 h-2 rounded-full bg-vscode-string" />
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-4 h-4 p-0 ml-1 hover:bg-vscode-tab"
                  onClick={(e) => {
                    e.stopPropagation();
                    closeTab(tab.id);
                  }}
                >
                  <X className="w-3 h-3" />
                </Button>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between  border-b border-border">
            <ModeToggle />
          </div>
          {renderFileContent()}
        </div>
      </div>
    </div>
  );
};

export default VSCodeLayout;
