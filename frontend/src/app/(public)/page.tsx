"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import Background3D from "@/components/Background3D";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-16 md:pt-48 md:pb-32 px-4 md:px-6">
        <Background3D />
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8 flex justify-center"
          >
            <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-background shadow-xl ring-4 ring-primary/20">
              <Image src="/images/profile_pic.jpg" alt="Abhisek Gochhayat" fill className="object-cover" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground">
              Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-500">A5 Universe</span>
            </h1>
            <p className="mt-6 text-xl text-muted-foreground max-w-3xl mx-auto">
              A comprehensive Developer Ecosystem Platform showcasing skills, innovative projects, research, and technical insights.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-10 flex flex-wrap justify-center gap-4"
          >
            <Button size="lg" className="rounded-full" nativeButton={false} render={<Link href="/projects" />}>
              View Projects <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full" nativeButton={false} render={<Link href="/resume.pdf" target="_blank" />}>
              <Download className="mr-2 h-4 w-4" /> Download Resume
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-12 flex justify-center gap-6 text-muted-foreground"
          >
            <Link href="#" className="hover:text-foreground transition-colors">
              <FaGithub className="h-6 w-6" />
              <span className="sr-only">GitHub</span>
            </Link>
            <Link href="#" className="hover:text-foreground transition-colors">
              <FaLinkedin className="h-6 w-6" />
              <span className="sr-only">LinkedIn</span>
            </Link>
            <Link href="/connect" className="hover:text-foreground transition-colors">
              <Mail className="h-6 w-6" />
              <span className="sr-only">Contact</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Areas */}
      <section className="py-24 bg-muted/30 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Platform Ecosystem</h2>
            <p className="text-muted-foreground">Explore the various modules designed for growth and collaboration.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Projects",
                description: "Deep dive into web development, AI/ML, and Android applications.",
                link: "/projects",
              },
              {
                title: "Research",
                description: "Publications, AI experiments, case studies, and ongoing research methodologies.",
                link: "/research",
              },
              {
                title: "News",
                description: "Instagram-style updates, tech insights, and latest developer stories.",
                link: "/blog",
              },
              {
                title: "Developers",
                description: "Engage in discussions, Q&A, and trending technical topics.",
                link: "/community",
              },
              {
                title: "Learning",
                description: "Catalog of completed courses, certifications, and technical roadmaps.",
                link: "/courses",
              },
              {
                title: "Connect",
                description: "Get in touch for collaborations, freelance work, or career opportunities.",
                link: "/connect",
              }
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <Card className="h-full bg-background border-border/50 hover:border-border transition-colors">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground mb-4">{feature.description}</p>
                    <Link href={feature.link} className="text-sm font-medium text-blue-500 hover:text-blue-600 inline-flex items-center">
                      Explore <ArrowRight className="ml-1 h-3 w-3" />
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
