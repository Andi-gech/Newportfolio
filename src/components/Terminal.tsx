import { useState, useEffect, useRef } from "react";
import { Terminal as TerminalIcon } from "lucide-react";
import type { TerminalProps } from "@/lib/types";
import { terminalOutput } from "@/data/TerminalData";

const Terminal = ({ className }: TerminalProps) => {
  const [commands, setCommands] = useState<string[]>([]);
  const [currentCommand, setCurrentCommand] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const typeCommand = async () => {
      setIsTyping(true);
      for (let i = 0; i < terminalOutput.length; i++) {
        await new Promise((resolve) => setTimeout(resolve, 100));
        setCommands((prev) => [...prev, terminalOutput[i]]);
      }
      setIsTyping(false);
    };

    const timer = setTimeout(typeCommand, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [commands]);

  const handleCommand = (cmd: string) => {
    const command = cmd.trim().toLowerCase();
    setCommands((prev) => [...prev, `$ ${cmd}`]);

    switch (command) {
      case "clear":
        setCommands([]);
        break;
      case "help":
        setCommands((prev) => [
          ...prev,
          "Available commands:",
          "  about    - Learn more about me",
          "  skills   - View my technical skills",
          "  projects - See my recent projects",
          "  contact  - Get in touch",
          "  clear    - Clear terminal",
          "",
        ]);
        break;
      case "about":
        setCommands((prev) => [
          ...prev,
          "Full Stack Developer | React Enthusiast | Cloud Architect",
          "",
          "🔹 2+ years of professional development experience",
          "🔹 Expertise in modern JavaScript frameworks and libraries",
          "🔹 Strong background in system design and architecture",
          "🔹 Passionate about  best practices",
          "",
        ]);
        break;
      case "skills":
        setCommands((prev) => [
          ...prev,
          "Technical Skills:",
          "",
          "Frontend: React, TypeScript, Next.js, Tailwind CSS",
          "Backend:  Node.js, Express, MongoDB",
          "Cloud:   Docker, Kubernetes",
          "Tools:    Git, VS Code, Figma",
          "",
        ]);
        break;

      case "projects":
        setCommands((prev) => [
          ...prev,
          "Recent Projects:",
          "",
          "📱 Student Experience App(on internal test)- React Native ,socket.io ,Node.js",
          "💻 Senay Movies - React, Tailwind, Gemini AI",
          "📚 Quizly AI - React, Node.js, MongoDB",
          "🌐 EduSphere LMS - MERN Stack, MongoDB, Express",
          "",
        ]);
        break;
      case "contact":
        setCommands((prev) => [
          ...prev,
          "Contact Information:",
          "",
          "📧 Email: andi.fab23@example.com",
          "💼 LinkedIn: linkedin.com/in/andualem-getachew-250a531a0/",
          "🐙 GitHub: https://github.com/Andi-gech",
          "🌐 Website: andi-gech.tech",
          "",
        ]);
        break;
      default:
        setCommands((prev) => [
          ...prev,
          `Command not found: ${command}`,
          "Type 'help' for available commands",
          "",
        ]);
    }
  };

  return (
    <div
      className={`bg-terminal-bg rounded-lg border border-border overflow-hidden ${className}`}
    >
      <div className="bg-vscode-tab border-b border-border px-4 py-2 flex items-center gap-2">
        <TerminalIcon className="w-4 h-4 text-terminal-text" />
        <span className="text-sm text-foreground">Terminal</span>
        <div className="flex gap-1 ml-auto">
          <div className="w-3 h-3 rounded-full bg-vscode-number"></div>
          <div className="w-3 h-3 rounded-full bg-vscode-string"></div>
          <div className="w-3 h-3 rounded-full bg-destructive"></div>
        </div>
      </div>

      <div
        ref={terminalRef}
        className="p-4 h-96 overflow-y-auto font-mono text-sm"
      >
        {commands.map((cmd, index) => (
          <div key={index} className="mb-1">
            {cmd.startsWith("$") ? (
              <div className="flex">
                <span className="text-terminal-prompt">andi@portfolio:~</span>
                <span className="text-terminal-text ml-1">{cmd}</span>
              </div>
            ) : (
              <div className="text-terminal-text">{cmd}</div>
            )}
          </div>
        ))}

        <div className="flex items-center">
          <span className="text-terminal-prompt">andi@portfolio:~$</span>
          <input
            type="text"
            value={currentCommand}
            onChange={(e) => setCurrentCommand(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleCommand(currentCommand);
                setCurrentCommand("");
              }
            }}
            className="bg-transparent text-terminal-text outline-none flex-1 ml-1"
            placeholder="Type a command..."
            autoFocus
          />
          {isTyping && (
            <span className="text-terminal-text animate-pulse">|</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default Terminal;
