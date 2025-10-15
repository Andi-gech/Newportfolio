import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function Package() {
  return (
    <Card className="bg-vscode-editor border-none">
      <CardHeader>
        <CardTitle className="text-vscode-keyword">// package.json</CardTitle>
      </CardHeader>
      <CardContent className="font-mono text-sm space-y-2">
        <div>
          <span className="text-vscode-string">{"{"}</span>
        </div>
        <div className="pl-4">
          <span className="text-vscode-property">"name"</span>:{" "}
          <span className="text-vscode-string">"my-portfolio"</span>,
        </div>
        <div className="pl-4">
          <span className="text-vscode-property">"version"</span>:{" "}
          <span className="text-vscode-string">"infinity.0.0"</span>,
        </div>
        <div className="pl-4">
          <span className="text-vscode-property">"description"</span>:{" "}
          <span className="text-vscode-string">
            "A portfolio that never ends"
          </span>
          ,
        </div>
        <div className="pl-4">
          <span className="text-vscode-property">"scripts"</span>:{" "}
          <span className="text-vscode-string">{"{"}</span>
        </div>
        <div className="pl-8">
          <span className="text-vscode-property">"start"</span>:{" "}
          <span className="text-vscode-string">"echo '123...🛸'"</span>,
        </div>
        <div className="pl-8">
          <span className="text-vscode-property">"build"</span>:{" "}
          <span className="text-vscode-string">"echo ' 🧱✨'"</span>,
        </div>
        <div className="pl-8">
          <span className="text-vscode-property">"test"</span>:{" "}
          <span className="text-vscode-string">"echo 'No need for tests'"</span>
          ,
        </div>
        <div className="pl-4">
          <span className="text-vscode-string">{"},"}</span>
        </div>
        <div className="pl-4">
          <span className="text-vscode-property">"dependencies"</span>:{" "}
          <span className="text-vscode-string">{"{"}</span>
        </div>
        <div className="pl-8">
          <span className="text-vscode-property">"react"</span>:{" "}
          <span className="text-vscode-string">"^18.0.0"</span>,
        </div>
        <div className="pl-8">
          <span className="text-vscode-property">"typescript"</span>:{" "}
          <span className="text-vscode-string">"^5.0.0"</span>,
        </div>
        <div className="pl-8">
          <span className="text-vscode-property">"coffee"</span>:{" "}
          <span className="text-vscode-string">{`">=1 cup"`}</span>,
        </div>
        <div className="pl-8">
          <span className="text-vscode-property">"luck"</span>:{" "}
          <span className="text-vscode-string">"100%"</span>,
        </div>
        <div className="pl-8">
          <span className="text-vscode-property">"sleep"</span>:{" "}
          <span className="text-vscode-string">"0hr"</span>
        </div>
        <div className="pl-4">
          <span className="text-vscode-string">{"}"}</span>
        </div>
        <div>
          <span className="text-vscode-string">{"}"}</span>
        </div>
        <div className="pt-2 text-muted-foreground">
          ⚠️ Warning: This code was brewed with too much caffeine and not enough
          sleep. Handle with care ☕💻🔥
        </div>
      </CardContent>
    </Card>
  );
}
