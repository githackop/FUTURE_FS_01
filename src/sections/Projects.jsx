import { ArrowUpRight, Github } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
const projects = [
    
      {
      title: "Worthy Waste",
      description:
        "A web application that connects NGOs with people having surplus food. Edible food is redirected to those in need, while inedible food is connected to vermicomposters to promote sustainable waste management.",
      image: "/projects/worthy.jpeg",
      tags: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MongoDB"],
      link: "#",
      github: "https://github.com/githackop/Worthywaste.git",
    },

    {
      title: "Cartify",
      description: "Built an AI-powered website generator using Gemini API that converts user prompts into functional HTML webpages.Integrated Monaco Editor to enable real-time code editing with instant live preview.Implemented HTML export and new-tab preview features for quick testing and deployment of generated ,websites",
       image: "/projects/ekart.jpeg",
      tags: ["React", "Tailwind CSS", "Shadcn UI", "API's","MongoDB","Node.js","Express.js"],
      link: "#",
      github: "https://github.com/githackop/Cartify.git",
    },
    {
      title: "WebBuilder",
      description: "Built an AI-powered website generator using Gemini API that converts user prompts into functional HTML webpages.Integrated Monaco Editor to enable real-time code editing with instant live preview.Implemented HTML export and new-tab preview features for quick testing and deployment of generated ,websites",
       image: "/projects/webbuilder.jpeg",
      tags: ["React", "Tailwind CSS", "Shadcn UI", "API's"],
      link: "#",
      github: "https://github.com/githackop/WebsiteBuilder.git",
    },
    
    {
      title: "Power House",
      description:"A high-energy fitness website designed to attract new members, showcase programs & trainers, provide diet and workout guidance, and encourage memberships or free trial bookings.",
      image: "/projects/gym.jpeg",
      tags: [ "Tailwind CSS", "React"],
      link: "#",
      github: "https://github.com/githackop/FUTURE_FS_03.git",
    },
    {
      title: "Weather Application",
      description:
        "A responsive weather application built using React that fetches real-time weather data from a public API. Users can search for cities and view current weather conditions with a clean UI.",
      image: "/projects/weather.jpeg",
      tags: ["React", "CSS", "API"],
      link: "#",
      github: "https://github.com/githackop/weather-app.git",
    },
    
    {
      title: "Todo Application",
      description:
        "A simple and efficient Todo application built using React that allows users to add, delete, and manage daily tasks while practicing state management and component-based architecture.",
      image: "/projects/project2.png",
      tags: ["React", "Tailwind CSS"],
      link: "#",
      github: "https://github.com/githackop/todo-app.git",
    },
        
    {
      title: "Caption Generator",
      description:
        "A frontend-based caption generator built using HTML, CSS, and JavaScript that dynamically generates creative captions based on user input.",
      image: "/projects/project3.png",
      tags: ["HTML", "CSS", "JavaScript"],
      link: "#",
      github: "https://github.com/githackop/CaptionGenerator.git",
    },
    
  ];
  
export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects that
            <span className="font-serif italic font-normal text-white">
              {" "}
              make an impact.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
        Working with web applications
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 
                bg-gradient-to-t from-card via-card/50
                 to-transparent opacity-60"
                />
                {/* Overlay Links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.link}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                  <a
                    href={project.github}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    className="w-5 h-5 
                  text-muted-foreground group-hover:text-primary
                   group-hover:translate-x-1 
                   group-hover:-translate-y-1 transition-all"
                  />
                </div>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <AnimatedBorderButton>
            View All Projects
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div>
      </div>
    </section>
  );
};