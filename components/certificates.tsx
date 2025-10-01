"use client"

import { useEffect, useRef } from "react"
import { Award, ExternalLink, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Certificates() {
  const sectionRef = useRef<HTMLElement>(null)

  const certificates = [
    {
      title: "MERN Stack Development",
      issuer: "Cosmos Institute",
      date: "February 2025",
      credentialId: "MERN-2025-001",
      description: "Comprehensive certification in MongoDB, Express.js, React.js, and Node.js development",
      link: "#",
    },
    {
      title: "React.js Advanced Concepts",
      issuer: "Online Learning Platform",
      date: "January 2025",
      credentialId: "REACT-ADV-2025",
      description: "Advanced React patterns, hooks, performance optimization, and state management",
      link: "#",
    },
    {
      title: "Node.js Backend Development",
      issuer: "Tech Academy",
      date: "December 2024",
      credentialId: "NODE-2024-456",
      description: "RESTful APIs, authentication, database integration, and server-side development",
      link: "#",
    },
    {
      title: "MongoDB Database Design",
      issuer: "MongoDB University",
      date: "November 2024",
      credentialId: "MONGO-DB-2024",
      description: "Database design, schema modeling, aggregation pipelines, and performance tuning",
      link: "#",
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
        section.querySelector(".certificates-heading"),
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
        section.querySelectorAll(".certificate-card"),
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: "power3.out",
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
    <section ref={sectionRef} id="certificates" className="py-20 relative reveal">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 certificates-heading">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Certifications & <span className="gradient-text">Achievements</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="glass rounded-lg p-6 certificate-card hover:border-accent/50 transition-all duration-300 hover:scale-105 will-change-transform group"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/30 transition-colors duration-300">
                  <Award className="w-6 h-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1">{cert.title}</h3>
                  <p className="text-accent text-sm font-semibold">{cert.issuer}</p>
                </div>
              </div>

              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{cert.description}</p>

              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{cert.date}</span>
                </div>
                <div className="text-xs">
                  <span className="text-muted-foreground/70">ID: </span>
                  <span className="font-mono">{cert.credentialId}</span>
                </div>
              </div>

              <Button
                asChild
                size="sm"
                variant="outline"
                className="border-accent text-accent hover:bg-accent hover:text-white bg-transparent w-full magnetic-btn"
              >
                <a href={cert.link} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Certificate
                </a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
