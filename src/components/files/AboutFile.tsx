export default function AboutFile() {
  return (
    <div className="p-4 bg-vscode-editor font-mono text-sm space-y-1">
      <div>
        <span className="text-vscode-keyword">const</span>{" "}
        <span className="text-vscode-variable">aboutMe</span>{" "}
        <span className="text-vscode-operator">=</span>{" "}
        <span className="text-vscode-string">{"{"}</span>
      </div>
      <div className="pl-4">
        <span className="text-vscode-property">name</span>:{" "}
        <span className="text-vscode-string">"Andualem"</span>,
      </div>
      <div className="pl-4">
        <span className="text-vscode-property">role</span>:{" "}
        <span className="text-vscode-string">"Web Developer"</span>,
      </div>
      <div className="pl-4">
        <span className="text-vscode-property">passions</span>:{" "}
        <span className="text-vscode-string">["UI/UX", "Code", "Coffee ☕"]</span>,
      </div>
      <div className="pl-4">
        <span className="text-vscode-property">description</span>:{" "}
        <span className="text-vscode-string">
          "I build beautiful and functional web apps that (usually) don't crash!"
        </span>
        ,
      </div>
      <div className="pl-4">
        <span className="text-vscode-property">portfolio</span>:{" "}
        <span className="text-vscode-string">"Feel free to explore!"</span>
      </div>
      <div>
        <span className="text-vscode-string">{"};"}</span>
      </div>
    
    </div>
  );
}
