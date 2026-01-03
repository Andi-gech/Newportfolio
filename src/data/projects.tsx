import p1 from "../assets/quizly.png";
import p2 from "../assets/edusuperapp.png";
import p3 from "../assets/senaymovie.png";
import p4 from "../assets/deconline.png";
import p5 from "../assets/EthioNet.png";

export const projects = [
  {
    title: "Quizly AI",
    description:
      "AI-powered quiz generator creating tests from PDF and ppt documents.",
    image: p1,
    tech: ["React Native", "Mern", "Gemini-Api"],
    github: "https://github.com/Andi-gech/Quizly.git",
    demo: "https://play.google.com/store/apps/details?id=com.andutii.quizlyapp",
    status: "Production",
    featured: true,
  },
  {
    title: "Ethio Net Translation Agency",
    description:
      "fully functional website with job posting ,application tracking, fully automated book ordering,service requesting and more.",
    image: p5,
    tech: ["Next.js", "Tailwind CSS", "Node.js"],
    github: "",
    demo: "https://ethionetagency.com/",
    status: "Live",
    featured: false,
  },
  {
    title: "Student Experience App",
    description:
      "Comprehensive mobile application enhancing student life with intuitive features and functionality.",
    image: p2,
    tech: ["React Native", "socket.io", "Node.js"],
    github: "https://github.com/Andi-gech/EduGraduation-Project.git",
    demo: "https://play.google.com/apps/internaltest/4701301928235661046",
    status: "Development",
    featured: true,
  },
  {
    title: "Senay Movies",
    description:
      "Movie discovery platform with Gemini AI-powered mood-based search technology.",
    image: p3,
    tech: ["React.js", "Tailwind", "Gemini AI"],
    github: "https://github.com/Andi-gech/Senay-Movie.git",
    demo: "https://smovies.studio/",
    status: "Development",
    featured: true,
  },
  {
    title: "EduSphere LMS",
    description:
      "Interactive online learning platform with integrated exam system.",
    image: p4,
    tech: ["MERN Stack", "MongoDB", "Express"],
    github: "https://github.com/Andi-gech/DEC-ONLINE.git",
    demo: "https://deconline-delta.vercel.app/about",
    status: "Development",
    featured: true,
  },
];
