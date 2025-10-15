import resume from "@/assets/resume.pdf";
export default function Resumepdf() {
  return (
  <div className="flex-1 bg-vscode-editor overflow-hidden">
          <iframe src={resume} className="w-full h-full" title="Resume"></iframe>
        </div>
  )
}
