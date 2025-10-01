"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null)
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({})

  const technologies = [
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
    {
      name: "TypeScript",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    },
    {
      name: "Tailwind CSS",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    },
    { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
    { name: "Supabase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg" },
    {
      name: "Framer",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/framermotion/framermotion-original.svg",
    },
    { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
    { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
    { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" },
    { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
    { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    {
      name: "JavaScript",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    },
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
    { name: "jQuery", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg" },
  ]

  const handleImageError = (techName: string) => {
    setImageErrors((prev) => ({ ...prev, [techName]: true }))
  }

  useEffect(() => {
    const loadGSAP = async () => {
      const { gsap } = await import("gsap")
      const { ScrollTrigger } = await import("gsap/ScrollTrigger")

      gsap.registerPlugin(ScrollTrigger)

      const section = sectionRef.current
      if (!section) return

      gsap.fromTo(
        section.querySelector(".skills-heading"),
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none play reverse",
          },
        },
      )

      gsap.fromTo(
        section.querySelectorAll(".skill-icon"),
        { opacity: 0, scale: 0, rotation: -180 },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.5,
          stagger: 0.03,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: section.querySelector(".skills-grid"),
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none play reverse",
          },
        },
      )

      gsap.fromTo(
        section.querySelectorAll(".strength-card"),
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.08,
          scrollTrigger: {
            trigger: section.querySelector(".strengths-section"),
            start: "top 80%",
            toggleActions: "play none play reverse",
          },
        },
      )
    }

    loadGSAP()
  }, [])

  return (
    <section ref={sectionRef} id="skills" className="py-32 relative overflow-hidden reveal z-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20 skills-heading relative z-20">
          <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">MY SKILLS</p>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif mb-4">
            The Secret <span className="gradient-text italic">Sauce</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto skills-grid relative z-20">
          <div className="grid grid-cols-6 md:grid-cols-9 gap-4 md:gap-6 justify-items-center">
            {technologies.map((tech, index) => (
              <div key={tech.name} className="relative group skill-icon">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-[#1a1a1a] border border-white/5 flex items-center justify-center p-3 transition-all duration-300 group-hover:bg-[#2a2a2a] group-hover:border-accent/50 group-hover:shadow-lg group-hover:shadow-accent/40 group-hover:scale-110 group-hover:-translate-y-2 cursor-pointer will-change-transform">
                  {!imageErrors[tech.name] ? (
                    <Image
                      src={tech.icon || "/placeholder.svg"}
                      alt={tech.name}
                      width={40}
                      height={40}
                      unoptimized
                      className="w-full h-full object-contain filter brightness-90 group-hover:brightness-110 transition-all duration-300 group-hover:scale-110"
                      onError={() => handleImageError(tech.name)}
                    />
                  ) : (
                    <span className="text-2xl font-bold text-accent">{tech.name.charAt(0)}</span>
                  )}
                </div>
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <span className="text-xs text-accent whitespace-nowrap font-medium">{tech.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 max-w-3xl mx-auto strengths-section relative z-20">
          <h3 className="text-2xl md:text-3xl font-semibold text-center mb-8">
            Personal <span className="gradient-text">Strengths</span>
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {["Self Motivated", "Hardworking", "Curious to Learn", "Collaboration", "Flexible", "Fast Learner"].map(
              (skill) => (
                <div
                  key={skill}
                  className="glass rounded-lg p-4 text-center border border-white/5 hover:border-accent/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-accent/20 cursor-pointer strength-card will-change-transform"
                >
                  <p className="text-sm md:text-base font-medium">{skill}</p>
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
