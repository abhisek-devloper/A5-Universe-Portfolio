"use client";

import { useState } from "react";
import { 
  GraduationCap, 
  BookOpen, 
  Map, 
  Sparkles, 
  Clock, 
  Award, 
  ArrowRight,
  Layers
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const learningItems = [
  // Courses
  {
    id: 1,
    title: "Android Masterclass: Kotlin & Jetpack Compose",
    category: "course",
    badge: "Certification Completed",
    provider: "Google Developers / Udemy",
    duration: "42 Hours",
    level: "Advanced",
    description: "Comprehensive deep dive into modern Android development, architecture components, MVVM, Room database, and real-time WebSocket messaging.",
    icon: "📱",
    color: "from-blue-500 to-indigo-600"
  },
  {
    id: 2,
    title: "Full-Stack Web Development with Next.js 15",
    category: "course",
    badge: "Interactive Roadmap",
    provider: "Vercel / Frontend Masters",
    duration: "36 Hours",
    level: "Intermediate to Senior",
    description: "Master App Router, Server Components, Server Actions, Tailwind CSS v4, and PostgreSQL database deployment on edge networks.",
    icon: "⚡",
    color: "from-purple-500 to-pink-600"
  },
  {
    id: 3,
    title: "Deep Learning & Neural Networks Specialization",
    category: "course",
    badge: "Research Track",
    provider: "DeepLearning.AI / Stanford",
    duration: "60 Hours",
    level: "Advanced",
    description: "Theory and hands-on implementation of CNNs, RNNs, Transformers, and Fractal feature extraction models in Python and TensorFlow.",
    icon: "🧠",
    color: "from-emerald-500 to-teal-600"
  },
  // Books
  {
    id: 4,
    title: "Designing Data-Intensive Applications",
    category: "book",
    badge: "Must Read",
    provider: "Martin Kleppmann (O'Reilly)",
    duration: "616 Pages",
    level: "Architecture",
    description: "The definitive guide to distributed systems design, data models, scalability, transactions, and consensus protocols in modern software.",
    icon: "📘",
    color: "from-amber-500 to-orange-600"
  },
  {
    id: 5,
    title: "Clean Architecture: A Craftsman's Guide",
    category: "book",
    badge: "Core Philosophy",
    provider: "Robert C. Martin",
    duration: "432 Pages",
    level: "Software Engineering",
    description: "Practical rules and guidelines for structuring robust, maintainable, and highly decoupled enterprise software architectures.",
    icon: "📙",
    color: "from-red-500 to-rose-600"
  },
  {
    id: 6,
    title: "Deep Learning with Python (2nd Edition)",
    category: "book",
    badge: "Practical AI",
    provider: "François Chollet (Manning)",
    duration: "504 Pages",
    level: "Machine Learning",
    description: "Written by the creator of Keras, exploring intuitive explanations and practical Python code for state-of-the-art AI models.",
    icon: "📗",
    color: "from-cyan-500 to-blue-600"
  },
  // Roadmaps
  {
    id: 7,
    title: "AI Engineer & LLM Integration Roadmap 2026",
    category: "roadmap",
    badge: "Active Track",
    provider: "A5 Tech Guides",
    duration: "6 Months Plan",
    level: "All Levels",
    description: "Step-by-step roadmap covering embeddings, RAG architectures, vector databases, LangChain, and deploying custom AI agents.",
    icon: "🗺️",
    color: "from-violet-600 to-purple-600"
  },
  {
    id: 8,
    title: "Senior Backend & Microservices Architecture Path",
    category: "roadmap",
    badge: "Career Growth",
    provider: "A5 Ecosystem",
    duration: "4 Months Plan",
    level: "Senior",
    description: "Structured learning path for mastering Docker, Kubernetes, event-driven Kafka messaging, Redis caching, and zero-downtime CI/CD.",
    icon: "🚀",
    color: "from-blue-600 to-cyan-500"
  },
];

export default function CoursesPage() {
  const [activeTab, setActiveTab] = useState<"all" | "course" | "book" | "roadmap">("all");

  const filteredItems = learningItems.filter(item => activeTab === "all" || item.category === activeTab);

  return (
    <div className="container mx-auto py-16 px-4 md:px-6 max-w-6xl">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
          <Sparkles className="w-4 h-4" /> Continuous Learning & Growth
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
          Learning Hub
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Explore our curated catalog of completed certifications, essential technical books, and structured developer roadmaps.
        </p>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mt-8">
          {[
            { id: "all", label: "All Resources", icon: Layers },
            { id: "course", label: "Courses & Certifications", icon: GraduationCap },
            { id: "book", label: "Recommended Books", icon: BookOpen },
            { id: "roadmap", label: "Career Roadmaps", icon: Map },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as "all" | "course" | "book" | "roadmap")}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm ${
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground shadow-md scale-105"
                    : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map((item) => (
          <Card key={item.id} className="overflow-hidden border-border/60 bg-background shadow-md hover:shadow-xl transition-all hover:-translate-y-1 duration-300 rounded-3xl flex flex-col justify-between">
            <div>
              {/* Card Header */}
              <div className={`p-6 bg-gradient-to-br ${item.color} text-white relative overflow-hidden`}>
                <div className="flex items-center justify-between relative z-10">
                  <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-black/20 backdrop-blur-md">
                    {item.badge}
                  </span>
                  <span className="text-3xl">{item.icon}</span>
                </div>
                <h2 className="text-xl font-bold mt-4 line-clamp-2 leading-snug relative z-10 drop-shadow-sm">
                  {item.title}
                </h2>
                <div className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-white/10 blur-xl pointer-events-none" />
              </div>

              {/* Card Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between text-xs font-medium text-muted-foreground pb-3 border-b border-border/40">
                  <span className="flex items-center gap-1.5 text-foreground font-semibold">
                    <Award className="w-4 h-4 text-primary" /> {item.provider}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {item.duration}
                  </span>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                  {item.description}
                </p>
              </div>
            </div>

            {/* Card Footer */}
            <div className="p-6 pt-0 flex items-center justify-between">
              <span className="text-xs font-semibold px-3 py-1 rounded-lg bg-secondary text-secondary-foreground">
                Level: {item.level}
              </span>
              <Button size="sm" variant="ghost" className="rounded-full text-primary hover:text-primary hover:bg-primary/10 font-bold group" nativeButton={true}>
                Explore <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
