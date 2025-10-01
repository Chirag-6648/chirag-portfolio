"use client"

import { useState } from "react"
import { Home, User, Code, Briefcase, FolderOpen, Mail, Download, Menu, X, Award } from "lucide-react"

export default function QuickBallNav() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { icon: Home, label: "Home", href: "#home" },
    { icon: User, label: "About", href: "#about" },
    { icon: Code, label: "Skills", href: "#skills" },
    { icon: Briefcase, label: "Experience", href: "#experience" },
    { icon: Award, label: "Certificates", href: "#certificates" },
    { icon: FolderOpen, label: "Projects", href: "#projects" },
    { icon: Mail, label: "Contact", href: "#contact" },
  ]

  const handleDownloadResume = () => {
    const link = document.createElement("a")
    link.href = "/resume.pdf"
    link.download = "Chirag_Rathod_Resume.pdf"
    link.click()
    setIsOpen(false)
  }

  const handleNavClick = () => {
    setIsOpen(false)
  }

  return (
    <div className="fixed top-8 right-8 z-50">
      <div
        className={`absolute top-20 right-0 glass rounded-2xl overflow-hidden transition-all duration-300 ${
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="flex flex-col p-2 gap-1 min-w-[200px]">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleNavClick}
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-accent/20 transition-colors duration-200 group"
            >
              <item.icon className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">
                {item.label}
              </span>
            </a>
          ))}

          <div className="h-px bg-border my-1" />

          <button
            onClick={handleDownloadResume}
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-accent/20 transition-colors duration-200 group"
          >
            <Download className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">
              Resume
            </span>
          </button>
        </div>
      </div>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="glass rounded-full p-4 hover:scale-110 transition-all duration-300"
      >
        {isOpen ? <X className="w-6 h-6 text-accent" /> : <Menu className="w-6 h-6 text-accent" />}
      </button>
    </div>
  )
}
