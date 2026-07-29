"use client";

import { useState } from "react";
import { 
  Download, 
  ExternalLink, 
  Star, 
  ShieldCheck, 
  Smartphone, 
  Globe, 
  Sparkles, 
  CheckCircle2, 
  Info,
  Layers,
  Cpu
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const projects = [
  {
    id: "hd5-wallpaper",
    title: "HD5 Wallpaper - 4K & HD Backgrounds",
    developer: "A5 Universe • Personalization",
    rating: "4.8",
    reviews: "2.4K reviews",
    downloads: "10K+",
    size: "18 MB",
    rated: "Rated for 3+",
    type: "android",
    apkUrl: "/androidApp/HD5 Wallpaper.apk",
    liveDemoUrl: null,
    iconBg: "from-blue-600 to-cyan-500",
    iconName: "🖼️",
    description: "High-definition 4K wallpapers with daily updates, OLED battery-saving dark themes, and one-click home/lock screen setup. Super lightweight and optimized for all Android screens.",
    whatsNew: "• Added 500+ new cyberpunk & nature 4K wallpapers\n• Improved image caching speed by 40%\n• Fixed minor UI bugs on Android 14",
    tags: ["Wallpapers", "4K", "OLED", "Personalization"],
    screenshots: [
      { title: "Home Feed", desc: "Browse 10,000+ curated 4K backgrounds" },
      { title: "Dark OLED Mode", desc: "Pure black wallpapers to save battery" },
      { title: "One-Click Apply", desc: "Instant setup for Lock & Home screen" },
    ]
  },
  {
    id: "loop-chat",
    title: "Loop - Real-Time Chat & News Messenger",
    developer: "A5 Universe • Communication",
    rating: "4.9",
    reviews: "5.1K reviews",
    downloads: "25K+",
    size: "24 MB",
    rated: "Rated for 12+",
    type: "android",
    apkUrl: "/androidApp/Loop-Chat App.apk",
    liveDemoUrl: null,
    iconBg: "from-purple-600 to-indigo-600",
    iconName: "💬",
    description: "Experience lightning-fast real-time messaging with end-to-end encryption, collaborative group chats, voice channels, and an integrated daily tech news feed.",
    whatsNew: "• Integrated real-time developer news feed in tab 3\n• Added voice messaging and file sharing up to 100MB\n• Enhanced WebSocket connection stability",
    tags: ["Messaging", "Realtime", "News", "Group Chat"],
    screenshots: [
      { title: "Direct Chat", desc: "Instant encrypted messaging with friends" },
      { title: "Group Channels", desc: "Collaborate in topic-based channels" },
      { title: "Tech News Feed", desc: "Stay updated with daily developer news" },
    ]
  },
  {
    id: "brain-tumor-ai",
    title: "Brain Tumor AI Diagnostic Engine (Hybrid Model 2)",
    developer: "A5 Research Labs • Medical AI",
    rating: "5.0",
    reviews: "Peer Reviewed",
    downloads: "Research",
    size: "Cloud Web App",
    rated: "Clinical Grade",
    type: "web",
    apkUrl: null,
    liveDemoUrl: "/research",
    iconBg: "from-emerald-600 to-teal-500",
    iconName: "🧠",
    description: "Advanced deep learning diagnostic tool combining Fractal analysis features with EfficientNet-B3 architecture for automated brain tumor detection and segmentation from MRI scans.",
    whatsNew: "• Updated ROC curve precision to 99.2%\n• Added real-time heatmap visualization for tumor boundaries\n• Exportable PDF clinical reports",
    tags: ["Deep Learning", "EfficientNet-B3", "Healthcare AI", "Python"],
    screenshots: [
      { title: "MRI Analysis", desc: "Automated scan detection & segmentation" },
      { title: "Confusion Matrix", desc: "99.2% validation accuracy metrics" },
      { title: "Fractal Mapping", desc: "Deep feature extraction layers" },
    ]
  },
];

export default function ProjectsPage() {
  const [activeTab, setActiveTab] = useState<"all" | "android" | "web">("all");

  const filteredProjects = projects.filter(p => activeTab === "all" || p.type === activeTab);

  return (
    <div className="container mx-auto py-16 px-4 md:px-6 max-w-5xl">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
          <Sparkles className="w-4 h-4" /> Google Play Store Experience
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
          Projects & Portfolio
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Explore, test, and directly install our verified mobile APKs and interactive cloud applications.
        </p>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {[
            { id: "all", label: "All Apps & Projects", icon: Layers },
            { id: "android", label: "Android Apps (APK)", icon: Smartphone },
            { id: "web", label: "AI & Web Apps", icon: Globe },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as "all" | "android" | "web")}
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

      {/* App Listings */}
      <div className="space-y-12">
        {filteredProjects.map((app) => (
          <Card key={app.id} className="overflow-hidden border-border/60 bg-background shadow-lg hover:shadow-xl transition-shadow rounded-3xl p-6 md:p-8">
            {/* Top Store Header */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-border/40">
              <div className="flex items-center gap-5">
                {/* App Icon */}
                <div className={`w-20 h-20 md:w-24 md:h-24 rounded-3xl bg-gradient-to-br ${app.iconBg} flex items-center justify-center text-4xl md:text-5xl shadow-lg shrink-0 border-2 border-white/20`}>
                  {app.iconName}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground">
                      {app.title}
                    </h2>
                    {app.type === "android" && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20">
                        <ShieldCheck className="w-3.5 h-3.5" /> Verified APK
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-primary mt-1 flex items-center gap-1.5">
                    {app.developer} <CheckCircle2 className="w-4 h-4 inline fill-primary text-background" />
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Contains ads • In-app purchases • Free to install
                  </p>
                </div>
              </div>

              {/* Install / Action Buttons */}
              <div className="flex items-center gap-3 w-full md:w-auto shrink-0">
                {app.apkUrl && (
                  <Button
                    size="lg"
                    className="w-full md:w-auto rounded-full font-bold px-8 py-6 text-base bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white shadow-lg hover:shadow-green-500/25 transition-all"
                    nativeButton={false}
                    render={<a href={app.apkUrl} download />}
                  >
                    <Download className="w-5 h-5 mr-2 animate-bounce" /> Install APK
                  </Button>
                )}
                {app.liveDemoUrl && (
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full md:w-auto rounded-full font-bold px-8 py-6 text-base border-2 border-primary/40 hover:bg-primary/10"
                    nativeButton={false}
                    render={<a href={app.liveDemoUrl} />}
                  >
                    <ExternalLink className="w-5 h-5 mr-2" /> Live Demo
                  </Button>
                )}
              </div>
            </div>

            {/* Store Stats Bar */}
            <div className="grid grid-cols-4 gap-4 py-6 border-b border-border/40 text-center">
              <div className="border-r border-border/40 last:border-r-0">
                <div className="flex items-center justify-center gap-1 font-extrabold text-lg md:text-xl text-foreground">
                  {app.rating} <Star className="w-4 h-4 fill-yellow-500 text-yellow-500 inline" />
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{app.reviews}</p>
              </div>
              <div className="border-r border-border/40 last:border-r-0">
                <div className="font-extrabold text-lg md:text-xl text-foreground">{app.downloads}</div>
                <p className="text-xs text-muted-foreground mt-0.5">Downloads</p>
              </div>
              <div className="border-r border-border/40 last:border-r-0">
                <div className="font-extrabold text-lg md:text-xl text-foreground">{app.rated}</div>
                <p className="text-xs text-muted-foreground mt-0.5">PEGI Rating</p>
              </div>
              <div>
                <div className="font-extrabold text-lg md:text-xl text-foreground">{app.size}</div>
                <p className="text-xs text-muted-foreground mt-0.5">Size / Type</p>
              </div>
            </div>

            {/* Screenshot Gallery */}
            <div className="py-6 border-b border-border/40">
              <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-primary" /> Preview & Screenshots
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {app.screenshots.map((screen, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-muted/40 border border-border/50 flex flex-col justify-between aspect-[16/10] group hover:border-primary/50 transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold px-2 py-1 rounded bg-background shadow-sm text-muted-foreground">
                        Screen 0{idx + 1}
                      </span>
                      <Sparkles className="w-4 h-4 text-primary opacity-60 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="mt-4">
                      <h4 className="font-bold text-base text-foreground group-hover:text-primary transition-colors">
                        {screen.title}
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                        {screen.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* About this app & What's New */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
              <div>
                <h3 className="text-base font-bold text-foreground mb-2 flex items-center gap-2">
                  <Info className="w-4 h-4 text-primary" /> About this application
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {app.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {app.tags.map((tag, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-medium">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-primary/5 border border-primary/15">
                <h3 className="text-sm font-bold text-primary mb-2 flex items-center gap-2">
                  <Cpu className="w-4 h-4" /> What&apos;s New in v2.4.0
                </h3>
                <p className="text-xs font-mono text-foreground/90 whitespace-pre-line leading-relaxed">
                  {app.whatsNew}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
