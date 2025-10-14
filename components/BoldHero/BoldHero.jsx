"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

const BoldHero = () => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const rotatingWords = [
    "Backend Developer",
    "API Architect",
    "Database Engineer",
    "Full Stack Developer",
    "Software Engineer",
    "Python Developer",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentWordIndex((prev) => (prev + 1) % rotatingWords.length);
        setIsAnimating(false);
      }, 300);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center py-24 md:py-32 lg:py-40 text-center relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-black">
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-400/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-400/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-emerald-400/8 to-cyan-400/8 rounded-full blur-3xl animate-spin-slow"></div>
      </div>

      <div className="absolute top-32 left-8 w-4 h-4 bg-red-500 rotate-45 animate-bounce delay-500"></div>
      <div className="absolute bottom-40 right-12 w-6 h-6 border-2 border-cyan-400 rotate-12 animate-pulse"></div>
      <div className="absolute top-1/3 right-20 w-3 h-12 bg-gradient-to-b from-emerald-400 to-transparent animate-pulse delay-700"></div>

      <div className="container px-4 md:px-6 max-w-6xl flex flex-col items-center justify-center space-y-8 relative z-10">
        <div className="space-y-6">
          <div className="relative">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-white to-gray-200 tracking-tight leading-none animate-fade-in">
              Hi, I'm
            </h1>

            <div className="flex items-center justify-center gap-4 mt-4 animate-fade-in-delay-1">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 tracking-tight leading-none">
                Shahriar
              </h1>
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-cyan-500 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                <Image
                  src="/images/shahriar.jpg"
                  alt="Shahriar - Backend Developer"
                  width={128}
                  height={128}
                  className="relative rounded-full object-cover border-4 border-white/30 shadow-2xl group-hover:scale-110 transition-transform duration-300"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2 animate-fade-in-delay-2">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-gray-100 tracking-tight leading-none">
              a{" "}
              <span className="relative inline-block">
                <span
                  className={`text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 transition-all duration-300 ${
                    isAnimating
                      ? "opacity-0 transform translate-y-2"
                      : "opacity-100 transform translate-y-0"
                  }`}
                >
                  {rotatingWords[currentWordIndex]}
                </span>
                <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full"></div>
              </span>
            </h2>
          </div>
        </div>

        <div className="max-w-4xl space-y-6 animate-fade-in-delay-3">
          <div className="flex flex-wrap gap-3 justify-center">
            {[
              "Python",
              "Django",
              "DjangoREST",
              "FastApi",
              "Mysql",
              "PostgreSQL",
              "Redis",
              "Celery",
              "Docker",
            ].map((skill, index) => (
              <span
                key={skill}
                className="px-4 py-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full text-gray-100 text-sm font-medium hover:bg-white/25 hover:scale-105 transition-all duration-300 cursor-default"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {skill}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 justify-center mt-8">
            <Link
              href={"/portfolio"}
              className="group relative px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full font-semibold text-white overflow-hidden hover:scale-105 transition-transform duration-300"
            >
              <span className="relative z-10">View My Work</span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>

            <Link
              href={"/contact"}
              className="px-8 py-4 border-2 border-white/40 rounded-full font-semibold text-gray-100 hover:bg-white/15 hover:border-white/60 transition-all duration-300"
            >
              Get In Touch
            </Link>

            {/* Download Resume Button */}
            <a
              href="/resume.pdf" // Place your resume in the public folder
              download="Shahriar_Resume.pdf"
              className="px-8 py-4 border-2 border-white/40 rounded-full font-semibold text-gray-100 hover:bg-white/15 hover:border-white/60 transition-all duration-300"
            >
              Download Resume
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes spin-slow {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }
        @keyframes tilt {
          0%,
          50%,
          100% {
            transform: rotate(0deg);
          }
          25% {
            transform: rotate(1deg);
          }
          75% {
            transform: rotate(-1deg);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        .animate-fade-in-delay-1 {
          animation: fade-in 0.8s ease-out 0.2s both;
        }
        .animate-fade-in-delay-2 {
          animation: fade-in 0.8s ease-out 0.4s both;
        }
        .animate-fade-in-delay-3 {
          animation: fade-in 0.8s ease-out 0.6s both;
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-tilt {
          animation: tilt 10s infinite linear;
        }
      `}</style>
    </section>
  );
};

export default BoldHero;
