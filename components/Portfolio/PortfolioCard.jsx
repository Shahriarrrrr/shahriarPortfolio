"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

// Badge Component
const Badge = ({ title }) => (
  <span className="px-4 py-2 text-sm font-medium bg-white/10 text-white rounded-full border border-white/20 backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
    {title}
  </span>
);

// Sample Projects Data
const projectsData = [
  {
    id: 1,
    projectName: "Disaster Management System and Relief Funds",
    projectDetail:
      "DMSRF is a one stop solution to connect Donors to Victims with support from Volunteers on disaster time's.",
    images: [
      "https://media.licdn.com/dms/image/v2/D5622AQGJodW68Ol-dg/feedshare-shrink_2048_1536/B56ZjcFa.HHcAw-/0/1756039066207?e=1759363200&v=beta&t=b5Mmy3x-D8L8QuH9UsT4TvPorO23Lnf_7_07H9BErQw",
      "https://media.licdn.com/dms/image/v2/D5622AQHPceUldjHbsQ/feedshare-shrink_2048_1536/B56ZjcFa.5HMAw-/0/1756039066762?e=1759363200&v=beta&t=oqp0w5iEc1Y-Y-q1naQu_Hwsk9FNTYESqrlrO3zbMec",
      "https://media.licdn.com/dms/image/v2/D5622AQHias9edwbk4w/feedshare-shrink_2048_1536/B56ZjcFa_THQAw-/0/1756039066914?e=1759363200&v=beta&t=eBG4hMtW9X8scfkOZNcUhZhHdr4il5iA0nESeWtefZU",
      "https://media.licdn.com/dms/image/v2/D5622AQGvYsWAJedMdw/feedshare-shrink_2048_1536/B56ZjcFa.6HQAw-/0/1756039066607?e=1759363200&v=beta&t=0Hp49uCNZCMBM3mbHeY9plq339XF51YSC4liUyXJBtg",
    ],
    url: "https://github.com/Shahriarrrrr/Disaster-Management-System",
    repoUrl: "https://github.com/Shahriarrrrr/Disaster-Management-System",
    technologiesUsed: [
      { tech: "Python" },
      { tech: "Django" },
      { tech: "REST api" },
      { tech: "Sqlite" },
      { tech: "React.js" },
      { tech: "TailwindCss" },
      { tech: "SSL Commerz" },
      { tech: "Redis" },
    ],
    category: "Web Application",
    year: "2024",
  },
  {
    id: 2,
    projectName: "E-Commerce Mobile App",
    projectDetail:
      "A sleek mobile commerce application with seamless payment integration, real-time inventory tracking, and personalized shopping experiences. Features include AR try-on, social sharing, and advanced recommendation algorithms.",
    images: [
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=1200&h=800&fit=crop",
    ],
    url: "https://example.com",
    repoUrl: "https://github.com/example",
    technologiesUsed: [
      { tech: "React Native" },
      { tech: "Node.js" },
      { tech: "MongoDB" },
      { tech: "Stripe" },
      { tech: "Firebase" },
    ],
    category: "Mobile App",
    year: "2024",
  },
];

const FullScreenPortfolio = () => {
  const [currentProject, setCurrentProject] = useState(0);
  const [currentImage, setCurrentImage] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const containerRef = useRef(null);
  const timeoutRef = useRef(null);
  const currentProjectRef = useRef(0);

  useEffect(() => {
    currentProjectRef.current = currentProject;
  }, [currentProject]);

  // Handle mouse wheel scrolling between projects
  useEffect(() => {
    const handleWheel = (e) => {
      e.preventDefault();

      if (timeoutRef.current) {
        return; // Ignore scroll events while debouncing
      }

      const currentProjectValue = currentProjectRef.current;

      if (e.deltaY > 0 && currentProjectValue < projectsData.length - 1) {
        setCurrentProject((prev) => prev + 1);
        setCurrentImage(0);
        setIsScrolling(true);
      } else if (e.deltaY < 0 && currentProjectValue > 0) {
        setCurrentProject((prev) => prev - 1);
        setCurrentImage(0);
        setIsScrolling(true);
      } else {
        return; // No project change needed
      }

      timeoutRef.current = setTimeout(() => {
        setIsScrolling(false);
        timeoutRef.current = null;
      }, 800);
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("wheel", handleWheel, { passive: false });
    }

    return () => {
      if (container) {
        container.removeEventListener("wheel", handleWheel);
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, []); // Removed isScrolling dependency to prevent constant re-registration

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (timeoutRef.current) return; // Use timeout ref instead of isScrolling state

      const project = projectsData[currentProject];
      switch (e.key) {
        case "ArrowUp":
          e.preventDefault();
          if (currentProject > 0) {
            setCurrentProject((prev) => prev - 1);
            setCurrentImage(0);
          }
          break;
        case "ArrowDown":
          e.preventDefault();
          if (currentProject < projectsData.length - 1) {
            setCurrentProject((prev) => prev + 1);
            setCurrentImage(0);
          }
          break;
        case "ArrowLeft":
          e.preventDefault();
          if (currentImage > 0) setCurrentImage((prev) => prev - 1);
          break;
        case "ArrowRight":
          e.preventDefault();
          if (currentImage < project.images.length - 1)
            setCurrentImage((prev) => prev + 1);
          break;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentProject, currentImage]);

  const project = projectsData[currentProject];

  return (
    <div
      ref={containerRef}
      className="w-screen h-screen fixed top-0 left-0 z-50 bg-black overflow-hidden"
    >
      {/* Background Gradient */}
      <div
        className="absolute inset-0 transition-all duration-1000 ease-out"
        style={{
          background: `linear-gradient(135deg, rgba(16,185,129,0.1) 0%, rgba(6,182,212,0.1) 25%, rgba(147,51,234,0.1) 50%, rgba(236,72,153,0.1) 75%, rgba(0,0,0,0.9) 100%)`,
        }}
      />

      {/* Main Content */}
      <div className="relative w-full h-full flex">
        {/* Left: Images */}
        <div className="w-4/5 h-full relative overflow-hidden">
          {project.images.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-700 ease-out ${
                index === currentImage
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-110"
              }`}
            >
              <Image
                src="/images/shahriar.jpg" // must be in public/images/
                alt="Shahriar - Backend Developer"
                width={128} // base size, can adjust for responsive
                height={128}
                className="relative w-16 h-16 md:w-24 md:h-24 lg:w-32 lg:h-32 rounded-full object-cover border-4 border-white/30 shadow-2xl group-hover:scale-110 transition-transform duration-300"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/30" />
            </div>
          ))}

          {/* Dots */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
            {project.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentImage
                    ? "bg-white scale-125 shadow-lg"
                    : "bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>

          {/* Arrows */}
          <button
            onClick={() =>
              currentImage > 0 && setCurrentImage((prev) => prev - 1)
            }
            className="absolute left-6 top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            disabled={currentImage === 0}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            onClick={() =>
              currentImage < project.images.length - 1 &&
              setCurrentImage((prev) => prev + 1)
            }
            className="absolute right-6 top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            disabled={currentImage === project.images.length - 1}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        {/* Right: Details */}
        <div className="w-2/5 h-full flex flex-col justify-center p-12 relative">
          <div className="space-y-8 transform transition-all duration-700 ease-out">
            <div className="flex items-center space-x-4 text-emerald-400 text-sm font-medium">
              <span className="px-3 py-1 bg-emerald-400/20 rounded-full">
                {project.category}
              </span>
              <span>•</span>
              <span>{project.year}</span>
            </div>

            <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-emerald-400 to-cyan-400 leading-tight">
              {project.projectName}
            </h1>

            <p className="text-xl text-gray-300 leading-relaxed max-w-lg">
              {project.projectDetail}
            </p>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-3">
                {project.technologiesUsed.map((tech, idx) => (
                  <Badge key={idx} title={tech.tech} />
                ))}
              </div>
            </div>

            <div className="flex space-x-4 pt-4">
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-bold rounded-full hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-emerald-400/30"
              >
                View Live Project
              </a>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white/10 hover:scale-105 transition-all duration-300 backdrop-blur-sm"
              >
                View Source
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Right Project Indicator */}
      <div className="absolute right-8 top-1/2 transform -translate-y-1/2 space-y-4">
        {projectsData.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrentProject(index);
              setCurrentImage(0);
            }}
            className={`block w-1 h-12 rounded-full transition-all duration-300 ${
              index === currentProject
                ? "bg-gradient-to-b from-emerald-400 to-cyan-400 w-2"
                : "bg-white/30 hover:bg-white/60"
            }`}
          />
        ))}
      </div>

      {/* Modern Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-4">
        {/* Mouse Icon with Animated Scroll Wheel */}
        <div className="relative">
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>

        {/* Cascading Chevrons */}
        <div className="flex flex-col items-center space-y-1">
          <svg
            className="w-4 h-4 text-white/40 animate-bounce"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
          <svg
            className="w-4 h-4 text-white/30 animate-bounce"
            style={{ animationDelay: "0.1s" }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
          <svg
            className="w-4 h-4 text-white/20 animate-bounce"
            style={{ animationDelay: "0.2s" }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>

        {/* Text Labels */}
        <div className="text-white/60 text-sm text-center space-y-1">
          <div className="text-xs font-medium tracking-wider">SCROLL</div>
        </div>
      </div>

      {/* Project Counter */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white/40 text-xs">
        Project {currentProject + 1} of {projectsData.length}
      </div>

      {/* Loading Spinner */}
      {isScrolling && (
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="w-16 h-16 border-4 border-emerald-400/30 border-t-emerald-400 rounded-full animate-spin"></div>
        </div>
      )}
    </div>
  );
};

export default FullScreenPortfolio;
