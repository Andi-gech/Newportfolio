import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export default function Css() {
  return (
    <Card className="bg-vscode-editor border-none">
      <CardHeader>
        <CardTitle className="text-vscode-string">// index.css</CardTitle>
      </CardHeader>
      <CardContent className="font-mono text-sm space-y-2">
        <div>
          <span className="text-vscode-property">body</span>{" "}
          <span className="text-vscode-string">{"{"}</span>
        </div>
        <div className="pl-4">
          <span className="text-vscode-property">background-color</span>:{" "}
          <span className="text-vscode-string">#282c34</span>;{" "}
       
        </div>
        <div className="pl-4">
          <span className="text-vscode-property">color</span>:{" "}
          <span className="text-vscode-string">#abb2bf</span>;{" "}
          
        </div>
        <div className="pl-4">
          <span className="text-vscode-property">font-family</span>:{" "}
          <span className="text-vscode-string">Coder</span>;{" "}
        
        </div>
        <div className="pl-4">
          <span className="text-vscode-property">overflow</span>:{" "}
          <span className="text-vscode-string">hidden</span>;{" "}
       
        </div>
        <div className="pl-4">
          <span className="text-vscode-property">animation</span>:{" "}
          <span className="text-vscode-string">"vibe 999s infinite"</span>;{" "}
         
        </div>
        <div>
          <span className="text-vscode-string">{"}"}</span>
        </div>

    
      </CardContent>
    </Card>
  );
}
