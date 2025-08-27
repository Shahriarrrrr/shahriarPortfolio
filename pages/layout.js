"use client"

import React, { useState } from "react"
import Nav from "../components/Common/Nav/Nav"
import { FaBars, FaMouse } from "react-icons/fa"

export default function Layout({ children }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="h-screen w-full flex flex-col select-none font-circular relative overflow-x-hidden">
      {/* Top bar for mobile */}
      <div className="lg:hidden">
        <div className="bg-DeepNightBlack text-LightGray w-full h-10 flex items-center justify-between px-2 relative">
          <div
            className="icon flex items-center gap-x-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="icon border-2 text-Green border-Green p-1 text-sm rounded-lg">
              <FaBars />
            </span>
          </div>
        </div>
      </div>

      {/* Main layout */}
      <div className="flex relative h-full w-full overflow-x-hidden">
        {/* Middle content */}
        <div className="flex-1 h-full bg-DeepNightBlack relative overflow-auto overflow-x-hidden no-scrollbar">
          {children}
        </div>

        {/* Right-corner icon */}
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="absolute top-4 right-4 z-10 text-Green flex items-center justify-center h-12 w-12 rounded-xl cursor-pointer text-2xl"
        >
          <FaBars />
        </div>

        {/* Slide-out Nav */}
        <Nav isOpen={isOpen} setIsOpen={setIsOpen} />
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
        <FaMouse className="text-gray-400 text-2xl" />
        <span className="text-gray-400 text-sm mt-1">Scroll</span>
      </div>
    </div>
  )
}
