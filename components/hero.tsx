"use client"

import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="container mx-auto px-4 z-10 text-center">
        <div className="space-y-6 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-balance">
            Hi, I'm <span className="gradient-text">Chirag Rathod</span>
          </h1>
          <p className="text-2xl md:text-3xl text-muted-foreground">Full Stack Web Developer</p>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Specializing in MERN Stack Development | Building scalable web applications with MongoDB, Express.js,
            React.js, and Node.js
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-8">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-white magnetic-btn glow-effect">
              <a href="#projects">View My Work</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-accent text-accent hover:bg-accent hover:text-white bg-transparent magnetic-btn"
            >
              <a href="#contact">Hire Me</a>
            </Button>
          </div>

          <div className="flex items-center justify-center gap-6 pt-8">
            <a
              href="https://github.com/Chirag-6648"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-accent transition-colors duration-300 hover:scale-110 transform"
            >
              <Github size={28} />
            </a>
            <a
              href="https://linkedin.com/in/chirag-rathod-208a98309"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-accent transition-colors duration-300 hover:scale-110 transform"
            >
              <Linkedin size={28} />
            </a>
            <a
              href="mailto:rathodchirag1467@gmail.com"
              className="text-foreground hover:text-accent transition-colors duration-300 hover:scale-110 transform"
            >
              <Mail size={28} />
            </a>
          </div>
        </div>

        <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown size={32} className="text-accent" />
        </a>
      </div>
    </section>
  )
}
