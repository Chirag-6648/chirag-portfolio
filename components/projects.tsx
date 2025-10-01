"use client"

import { useEffect, useRef } from "react"
import { ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null)

  const projects = [
    {
      title: "Restaurant Management System",
      subtitle: "Snappy Snackes",
      description:
        "A comprehensive restaurant management system enabling users to book tables, order food, and pay online. Features include order history, customer feedback, and admin dashboard for managing dishes and viewing orders.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      image: "/modern-restaurant-dashboard.png",
      github: "#",
      demo: "#",
    },
    {
      title: "Blog Application",
      subtitle: "Full-Featured Blog Platform",
      description:
        "A modern blog application built with MERN stack and Appwrite for backend services. Features include user authentication, create/edit posts, rich text editor, and responsive design.",
      tech: ["React.js", "Appwrite", "Tailwind CSS", "Node.js"],
      image: "/modern-blog-application-interface.jpg",
      github: "#",
      demo: "#",
    },
    {
      title: "E-Commerce Platform",
      subtitle: "Online Shopping Experience",
      description:
        "A full-stack e-commerce platform with product catalog, shopping cart, user authentication, payment integration, and order management system.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Stripe"],
      image: "/modern-ecommerce-website.png",
      github: "#",
      demo: "#",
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
        section.querySelectorAll(".project-card"),
        { opacity: 0, y: 100, rotationX: -15 },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
            end: "bottom 20%",
            toggleActions: "play reverse play reverse",
          },
        },
      )
    }

    loadGSAP()
  }, [])

  return (
    <section ref={sectionRef} id="projects" className="py-20 relative reveal">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="glass rounded-lg overflow-hidden group cursor-pointer project-card hover:shadow-2xl hover:shadow-accent/20 transition-all duration-500 will-change-transform"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110 group-hover:rotate-2"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-1">{project.title}</h3>
                <p className="text-accent text-sm mb-3">{project.subtitle}</p>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-1 bg-accent/20 text-accent rounded-full hover:bg-accent/30 transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="border-accent text-accent hover:bg-accent hover:text-white bg-transparent magnetic-btn"
                  >
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="sm"
                    className="bg-accent hover:bg-accent/90 text-white magnetic-btn glow-effect"
                  >
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Demo
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
