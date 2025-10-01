"use client"

import { useEffect, useRef } from "react"
import { Briefcase, GraduationCap, Award } from "lucide-react"

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null)

  const experiences = [
    {
      type: "work",
      icon: Briefcase,
      title: "MERN Stack Developer Intern",
      organization: "Tech Company",
      location: "Ahmedabad, India",
      date: "April 2025",
      description:
        "Working on full-stack web applications using MERN stack, implementing RESTful APIs, and collaborating with the development team.",
    },
    {
      type: "education",
      icon: Award,
      title: "Full Stack Developer Course",
      organization: "Cosmos Institute",
      location: "Bhavnagar, India",
      date: "August 2024 - February 2025",
      description:
        "Completed comprehensive MERN Stack Developer Course covering MongoDB, Express.js, React.js, and Node.js. Built real-world projects and gained hands-on experience.",
    },
    {
      type: "education",
      icon: GraduationCap,
      title: "Bachelor of Computer Application",
      organization: "Shree Swaminarayan College of Computer Science, MKBU",
      location: "Bhavnagar, India",
      date: "2021 - 2024",
      description:
        "Graduated with B+ grade. Gained strong foundation in computer science fundamentals, programming, and web development.",
    },
  ]

  useEffect(() => {
    const loadGSAP = async () => {
      const { gsap } = await import("gsap")
      const { ScrollTrigger } = await import("gsap/ScrollTrigger")

      gsap.registerPlugin(ScrollTrigger)

      const section = sectionRef.current
      if (!section) return

      gsap.fromTo(
        section.querySelector(".experience-heading"),
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
            toggleActions: "play reverse play reverse",
          },
        },
      )

      gsap.fromTo(
        section.querySelectorAll(".experience-card"),
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          scrollTrigger: {
            trigger: section,
            start: "top 60%",
            toggleActions: "play reverse play reverse",
          },
        },
      )
    }

    loadGSAP()
  }, [])

  return (
    <section ref={sectionRef} id="experience" className="py-20 relative reveal">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 experience-heading">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Experience & <span className="gradient-text">Education</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-accent/30"></div>

            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative mb-12 experience-card ${index % 2 === 0 ? "md:pr-1/2" : "md:pl-1/2 md:ml-auto"}`}
              >
                <div className="flex items-start gap-4 md:gap-8">
                  {/* Timeline dot */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-16 h-16 glass rounded-full flex items-center justify-center z-10">
                    <exp.icon className="w-8 h-8 text-accent" />
                  </div>

                  {/* Content */}
                  <div className={`ml-24 md:ml-0 ${index % 2 === 0 ? "md:mr-24" : "md:ml-24"} w-full`}>
                    <div className="glass rounded-lg p-6 hover:border-accent/50 transition-all duration-300 hover:scale-105 will-change-transform">
                      <span className="text-accent text-sm font-semibold">{exp.date}</span>
                      <h3 className="text-xl font-bold mt-2 mb-1">{exp.title}</h3>
                      <p className="text-muted-foreground mb-2">{exp.organization}</p>
                      <p className="text-sm text-muted-foreground mb-3">{exp.location}</p>
                      <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
