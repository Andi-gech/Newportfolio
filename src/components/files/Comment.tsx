import { useState, useEffect } from "react";
import { SendHorizonal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { comments as cm } from "@/data/CommentData";

// Typewriter effect component
function TypewriterText({ text, speed = 20, delay = 0 }: { text: string; speed?: number; delay?: number }) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let i = 0;
    setDisplayedText(""); 
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayedText((prev) => prev + text[i]);
        i++;
        if (i >= text.length) clearInterval(interval);
      }, speed);

      (window as any)._typewriterInterval = interval;
    }, delay * 10);

    return () => {
      clearTimeout(timeout);
      clearInterval((window as any)._typewriterInterval);
    };
  }, [text, speed]);

  return <span>{displayedText}</span>;
}

export default function CommentsFile() {
  const [comments, setComments] = useState(cm);
  const [newComment, setNewComment] = useState("");
  const [username, setUsername] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !username.trim()) return;

    const newEntry = {
      username: username.trim(),
      position: "Visitor",
      comment: newComment.trim(),
    };

    setComments((prev) => [...prev, newEntry]);
    setNewComment("");
    setUsername("");
    setShowSuccess(true);

    setTimeout(() => {
      setShowSuccess(false);
    }, 3000);
  };

  return (
    <div className="flex-1 bg-vscode-editor overflow-scroll text-sm text-green-400 font-mono px-6 py-4">
      <h2 className="text-xl text-vscode-terminal-purple font-semibold mb-2">
        // Project Comments
      </h2>

      <pre className="whitespace-pre-wrap mb-4">
        {`// Below are thoughts from developers and visitors about this portfolio project.`}
      </pre>

      <div className="space-y-3">
        {comments.map((comment, idx) => (
          <div key={idx} className="bg-vscode-terminal-black p-3 rounded">
            <div className="flex items-center mb-1">
              <span className="text-purple-500 font-semibold mr-2">
                @{comment.username}
              </span>
              <span className="text-xs text-gray-500">— {comment.position}</span>
            </div>
            <p className="text-gray-400">
              "
              <TypewriterText text={comment.comment} speed={15} delay={100 * idx} />
              "
            </p>
          </div>
        ))}
      </div>

      {showSuccess && (
        <div className="mt-4 text-green-300 text-xs">
          // ✅ Your comment was submitted successfully
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="mt-6 flex flex-col gap-2 bg-vscode-terminal-black p-3 rounded"
      >
        <Input
          placeholder="// Enter your name"
          className="bg-vscode-editor text-white font-mono text-sm placeholder:text-vscode-terminal-comment focus-visible:ring-0 border-none focus-visible:ring-offset-0"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <div className="flex items-center space-x-2">
          <Input
            placeholder="// Type your feedback here"
            className="bg-vscode-editor text-white font-mono text-sm placeholder:text-vscode-terminal-comment focus-visible:ring-0 border-none focus-visible:ring-offset-0"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
          />
          <Button type="submit" variant="ghost" className="text-green-400 hover:bg-vscode-editor">
            <SendHorizonal className="w-4 h-4" />
          </Button>
        </div>
      </form>

      <div className="mt-2 text-xs text-vscode-terminal-comment">
        // Your comment will appear below after approval
      </div>
    </div>
  );
}
