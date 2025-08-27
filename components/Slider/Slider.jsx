import React from "react";

const techStack = [
  // Languages
  { name: "Python", img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg" },
  { name: "JavaScript", img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" },
  { name: "Java", img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg" },
  { name: "C++", img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/cplusplus/cplusplus-original.svg" },
  
  // Frameworks / Tools
  { name: "Django", img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/django/django-plain.svg" },
  { name: "FastAPI", img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/fastapi/fastapi-original.svg" },
  { name: "Docker", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
  { name: "Celery", img: "https://img.favpng.com/12/22/16/celery-python-node-js-task-png-favpng-BksPL1hf5YUnxn2jV90Dy7sMJ.jpg" },
  { name: "Redis", img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/redis/redis-original.svg" },
  { name: "Postman", img: "https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg" },
  { name: "VS Code", img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/vscode/vscode-original.svg" },
  { name: "Git", img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg" },
  { name: "GitHub", img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/github/github-original.svg" },
  { name: "React", img: "https://www.vectorlogo.zone/logos/reactjs/reactjs-icon.svg" },
  { name: "React Native", img: "https://4409803.fs1.hubspotusercontent-na1.net/hubfs/4409803/react-native%20%281%29.png" },
  
  // Databases
  { name: "PostgreSQL", img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg" },
  { name: "MongoDB", img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg" },
  { name: "MySQL", img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg" },
];

export default function Slider() {
  return (
    <div className="relative w-full overflow-hidden bg-black py-6 mt-2 group">
      {/* The track */}
      <div className="flex animate-slide space-x-12 group-hover:[animation-play-state:paused]">
        {/* First set */}
        {techStack.map((tech, index) => (
          <div
            key={`first-${index}`}
            className="flex flex-col items-center justify-center min-w-[120px] flex-shrink-0 transition-transform duration-300 hover:scale-110"
          >
            <img
              src={tech.img}
              alt={tech.name}
              className="h-16 w-16 object-contain"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
            <p className="mt-2 text-sm font-medium text-gray-300">{tech.name}</p>
          </div>
        ))}
        {/* Second set for seamless loop */}
        {techStack.map((tech, index) => (
          <div
            key={`second-${index}`}
            className="flex flex-col items-center justify-center min-w-[120px] flex-shrink-0 transition-transform duration-300 hover:scale-110"
          >
            <img
              src={tech.img}
              alt={tech.name}
              className="h-16 w-16 object-contain"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
            <p className="mt-2 text-sm font-medium text-gray-300">{tech.name}</p>
          </div>
        ))}
      </div>
      
      {/* Animation styles */}
      <style>
        {`
          @keyframes slide {
            0% { 
              transform: translateX(0); 
            }
            100% { 
              transform: translateX(calc(-120px * ${techStack.length} - 48px * ${techStack.length - 1})); 
            }
          }
          .animate-slide {
            animation: slide 30s linear infinite;
          }
        `}
      </style>
    </div>
  );
}