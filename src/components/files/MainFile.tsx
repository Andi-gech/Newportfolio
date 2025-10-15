import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
export default function MainFile() {
  return (
    <Card className="bg-vscode-editor border-none">
      <CardHeader>
        <CardTitle className="text-vscode-function">// main.tsx</CardTitle>
      </CardHeader>
      <CardContent className="font-mono text-sm space-y-2">
        <div>
          <span className="text-vscode-keyword">import</span>{" "}
          <span className="text-vscode-string">React</span>{" "}
          <span className="text-vscode-keyword">from</span>{" "}
          <span className="text-vscode-string">'react'</span>;
          
        </div>
        <div>
          <span className="text-vscode-keyword">import</span>{" "}
          <span className="text-vscode-string">ReactDOM</span>{" "}
          <span className="text-vscode-keyword">from</span>{" "}
          <span className="text-vscode-string">'react-dom/client'</span>;
      
        </div>
        <div className="pt-2">
          <span className="text-vscode-keyword">const</span>{" "}
          <span className="text-vscode-function">root</span> =
          ReactDOM.createRoot(document.getElementById(
          <span className="text-vscode-string">'root'</span>));
        
        </div>
        <div className="pt-2">root.render(</div>
        <div className="pl-4">
          &lt;React.StrictMode&gt;{" "}
          
        </div>
        <div className="pl-8">
          &lt;App /&gt;{" "}
        
        </div>
        <div className="pl-4">&lt;/React.StrictMode&gt;</div>
        <div>
          );{" "}
       
        </div>
      </CardContent>
    </Card>
  );
}
