"use client"

import { useState } from "react"
import CardLayout from "../../Common/CardLayout"

const ExpertiseCard = ({ data }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [isClicked, setIsClicked] = useState(false)

  const handleClick = () => {
    setIsClicked(true)
    setTimeout(() => setIsClicked(false), 200)
  }

  return (
    <CardLayout>
      <div
        className={`
          h-full flex flex-col justify-between rounded-2xl border cursor-pointer
          bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-md
          transition-all duration-500 ease-out
          ${
            isHovered
              ? "border-green-400/40 shadow-2xl shadow-green-500/20 scale-[1.05] bg-gradient-to-br from-gray-800/90 to-gray-700/90"
              : "border-white/10 shadow-lg hover:shadow-xl"
          }
          ${isClicked ? "scale-[0.98]" : ""}
          group relative overflow-hidden
        `}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleClick}
      >
        <div
          className={`
          absolute inset-0 bg-gradient-to-br from-green-500/5 to-blue-500/5 
          transition-opacity duration-500
          ${isHovered ? "opacity-100" : "opacity-0"}
        `}
        />

        <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity duration-300">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <div className="w-1 h-1 bg-blue-400 rounded-full mt-2 ml-3 animate-pulse delay-150" />
        </div>

        <div className="relative z-10 p-6 h-full flex flex-col justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`
              w-10 h-10 rounded-lg bg-gradient-to-br from-green-500/20 to-blue-500/20 
              flex items-center justify-center transition-all duration-300
              ${isHovered ? "scale-110 from-green-500/30 to-blue-500/30" : ""}
            `}
            >
              <div className="w-4 h-4 bg-gradient-to-br from-green-400 to-blue-400 rounded-sm" />
            </div>
            <h3
              className={`
              text-lg font-semibold tracking-wide transition-all duration-300
              ${isHovered ? "text-white" : "text-gray-100"}
            `}
            >
              {data.title}
            </h3>
          </div>

          <div className="my-4 relative">
            <div
              className={`
              h-[2px] bg-gradient-to-r from-transparent via-green-500 to-transparent rounded-full
              transition-all duration-500
              ${isHovered ? "w-full opacity-100" : "w-12 opacity-60"}
            `}
            />
            <div
              className={`
              absolute top-0 left-0 h-[2px] bg-gradient-to-r from-green-400 to-blue-400 rounded-full
              transition-all duration-700 delay-100
              ${isHovered ? "w-1/3 opacity-80" : "w-0 opacity-0"}
            `}
            />
          </div>

          <div className="flex-1">
            <p
              className={`
              text-sm leading-relaxed transition-all duration-300
              ${isHovered ? "text-gray-200" : "text-gray-300"}
            `}
            >
              {data.desc}
            </p>
          </div>

          <div
            className={`
            mt-4 flex items-center justify-between opacity-0 transition-all duration-300
            ${isHovered ? "opacity-100 translate-y-0" : "translate-y-2"}
          `}
          >
            <div className="flex gap-1">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className={`
                    w-1.5 h-1.5 rounded-full bg-gradient-to-r from-green-400 to-blue-400
                    transition-all duration-300
                    ${isHovered ? "animate-pulse" : ""}
                  `}
                  style={{ animationDelay: `${i * 100}ms` }}
                />
              ))}
            </div>
            <div className="text-xs text-gray-400 font-medium">Explore →</div>
          </div>
        </div>

        <div
          className={`
          absolute inset-0 rounded-2xl border border-transparent
          bg-gradient-to-br from-green-500/20 via-transparent to-blue-500/20
          opacity-0 transition-opacity duration-500
          ${isHovered ? "opacity-100" : ""}
        `}
          style={{ mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)", maskComposite: "xor" }}
        />
      </div>
    </CardLayout>
  )
}

export default ExpertiseCard
