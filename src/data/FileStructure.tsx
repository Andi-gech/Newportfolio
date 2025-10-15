 import {File } from "lucide-react";
 interface FileItem {
  name: string;
  type: 'file' | 'folder';
  icon?: React.ReactNode;
  content?: React.ReactNode;
  children?: FileItem[];
  expanded?: boolean;
}

 export const fileStructure: FileItem[] = [
    {
      name: "portfolio",
      type: "folder",
      expanded: true,
      children: [
        {
          name: "src",
          type: "folder",
          expanded: true,
          children: [
           {
              name: "components",
              type: "folder",
              expanded: true,
              children: [
                { name: "About.tsx", type: "file", icon: <File className="w-4 h-4 text-vscode-function" /> },
                { name: "Projects.tsx", type: "file", icon: <File className="w-4 h-4 text-vscode-function" /> },
                { name: "Skills.tsx", type: "file", icon: <File className="w-4 h-4 text-vscode-function" /> },
                { name: "Contact.tsx", type: "file", icon: <File className="w-4 h-4 text-vscode-function" /> },
              ]
            },
              {name:"App.tsx", type: "file", icon: <File className="w-4 h-4 text-vscode-function" /> },
             
            { name: "main.tsx", type: "file", icon: <File className="w-4 h-4 text-vscode-function" /> },
            { name: "index.css", type: "file", icon: <File className="w-4 h-4 text-vscode-string" /> },
          ]
        },
        { name: "package.json", type: "file", icon: <File className="w-4 h-4 text-vscode-keyword" /> },
        { name: "README.md", type: "file", icon: <File className="w-4 h-4 text-vscode-comment" /> },
      ]
    }
    ,
    {
      name: "assets",
      type: "folder",
      children: [
        { name: "profile.jpg", type: "file", icon: <File className="w-4 h-4 text-vscode-image" /> },
        { name: "me.jpg", type: "file", icon: <File className="w-4 h-4 text-vscode-image" /> },
      ]
    }
    ,
    {
      name: "docs",
      type: "folder",
      children: [
        { name: "resume.pdf", type: "file", icon: <File className="w-4 h-4 text-vscode-document" /> },
     ]
    },
    {
      name: "comments.md",
      type: "file",
      icon: <File className="w-4 h-4 text-vscode-document" />,
    },
  ];