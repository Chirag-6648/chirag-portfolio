"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const descriptionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const loadGSAP = async () => {
      const { gsap } = await import("gsap")
      const { ScrollTrigger } = await import("gsap/ScrollTrigger")

      gsap.registerPlugin(ScrollTrigger)

      const section = sectionRef.current
      if (!section) return

      const image = section.querySelector(".profile-image")
      if (image) {
        gsap.to(image, {
          y: -50,
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
            toggleActions: "play none none reverse",
          },
        })
      }

      const title = titleRef.current
      if (title) {
        const text = title.textContent || ""
        title.textContent = ""

        gsap.to(title, {
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
            onEnter: () => {
              let index = 0
              const interval = setInterval(() => {
                if (index < text.length) {
                  title.textContent += text[index]
                  index++
                } else {
                  clearInterval(interval)
                }
              }, 50)
            },
            once: true,
          },
        })
      }

      const descriptions = descriptionRef.current?.querySelectorAll("p")
      if (descriptions) {
        descriptions.forEach((p, idx) => {
          const text = p.textContent || ""
          p.textContent = ""

          gsap.to(p, {
            scrollTrigger: {
              trigger: section,
              start: "top 60%",
              onEnter: () => {
                setTimeout(() => {
                  let index = 0
                  const interval = setInterval(() => {
                    if (index < text.length) {
                      p.textContent += text[index]
                      index++
                    } else {
                      clearInterval(interval)
                    }
                  }, 20)
                }, idx * 1000)
              },
              once: true,
            },
          })
        })
      }
    }

    loadGSAP()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="py-20 relative reveal">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-accent/20 rounded-full blur-3xl"></div>
              <div className="relative glass rounded-2xl p-2 float-animation profile-image">
                <Image
                  src="/images/chirag-profile.webp"
                  alt="Chirag Rathod"
                  width={400}
                  height={400}
                  className="rounded-2xl"
                />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 ref={titleRef} className="text-3xl font-bold min-h-[40px]">
              I'm a <span className="gradient-text">Full Stack Developer</span>
            </h3>
            <div ref={descriptionRef} className="space-y-4">
              <p className="text-muted-foreground text-lg leading-relaxed min-h-[120px]">
                I am Chirag Rathod, a recent BCA graduate from Shree Swaminarayan College of Computer Science Bhavnagar,
                with "B+" grade. I am eager to start a career in the tech industry with a solid foundation in the MERN
                stack (MongoDB, Express.js, React.js, Node.js).
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed min-h-[100px]">
                I have the skills necessary for web development and design, and I am happy to use my skills and learn
                from experienced professionals in the industry. I am self-motivated, hardworking, and curious to learn
                new technologies.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="glass rounded-lg p-4 hover:border-accent/30 transition-all duration-300 hover:scale-105 cursor-pointer">
                <p className="text-muted-foreground">Name</p>
                <p className="font-semibold">Chirag Rathod</p>
              </div>
              <div className="glass rounded-lg p-4 hover:border-accent/30 transition-all duration-300 hover:scale-105 cursor-pointer">
                <p className="text-muted-foreground">Email</p>
                <p className="font-semibold text-sm">rathodchirag1467@gmail.com</p>
              </div>
              <div className="glass rounded-lg p-4 hover:border-accent/30 transition-all duration-300 hover:scale-105 cursor-pointer">
                <p className="text-muted-foreground">Phone</p>
                <p className="font-semibold">+91 7359516321</p>
              </div>
              <div className="glass rounded-lg p-4 hover:border-accent/30 transition-all duration-300 hover:scale-105 cursor-pointer">
                <p className="text-muted-foreground">Location</p>
                <p className="font-semibold">Bhavnagar, India</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
