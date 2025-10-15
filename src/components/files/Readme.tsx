export default function Readme() {
  return (
    <div className=" min-h-screen p-4 md:p-8">
      <div className=" max-w-3xl mx-auto p-6 md:p-8">
        <h1 className="text-2xl md:text-3xl font-bold  mb-4 pb-4 border-b border-[#d8dee4]">
          Portfolio README
        </h1>

        <div className="prose prose-slate max-w-none">
          <p className=" mb-4 leading-relaxed">
            This is a simple portfolio application built with React and
            TypeScript.
          </p>

          <div className="border-l-4 border-[#54aeff] p-4 rounded-r mb-6">
            <p className="text-[#0550ae] font-medium">
              Explore my projects, skills, and contact information
            </p>
          </div>

          <div className="flex items-start mb-6">
            <div className="bg-[#0969da] text-white text-xs font-medium rounded-full w-5 h-5 flex items-center justify-center mt-1 mr-2">
              i
            </div>
            <p className="">
              You can explore my projects, skills, and contact information
            </p>
          </div>

          <div className="border border-[#d0d7de] rounded-md p-4 mb-6">
            <p className=" font-medium mb-2">Getting Started</p>
            <div className="flex items-center text-[#57606a] text-sm">
              <span className="mr-2">→</span>
              <span>Feel free to reach out via the contact page!</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
