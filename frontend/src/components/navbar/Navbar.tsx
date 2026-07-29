"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FolderGit2, 
  BookOpen, 
  Newspaper, 
  Users, 
  GraduationCap, 
  Mail, 
  Menu, 
  X, 
  Sun, 
  Moon,
  LayoutGrid
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const navItems = [
  { name: "Projects", href: "/projects", icon: FolderGit2, color: "group-hover:text-blue-500" },
  { name: "Research", href: "/research", icon: BookOpen, color: "group-hover:text-emerald-500" },
  { name: "News", href: "/blog", icon: Newspaper, color: "group-hover:text-purple-500" },
  { name: "Developers", href: "/community", icon: Users, color: "group-hover:text-cyan-500" },
  { name: "Learning", href: "/courses", icon: GraduationCap, color: "group-hover:text-amber-500" },
  { name: "Connect", href: "/connect", icon: Mail, color: "group-hover:text-rose-500" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);
  const [timeStr, setTimeStr] = useState<string>("");
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  // Windows 11 Taskbar Live Clock
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    };
    updateClock();
    const interval = setInterval(updateClock, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 dark:border-white/10 bg-white/75 dark:bg-zinc-950/75 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60 shadow-lg">
      <div className="max-w-screen-2xl mx-auto flex h-14 md:h-16 items-center justify-between px-4 md:px-6 relative">
        
        {/* Left Section: Circular A5 Logo (Windows 11 Start/Home Button on Left Top) */}
        <div className="w-48 xl:w-64 flex items-center justify-start shrink-0">
          <Link 
            href="/" 
            className="group relative z-10 p-1 rounded-full transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] active:scale-95"
            title="Home (Start)"
          >
            <motion.div 
              whileHover={{ rotate: 360, scale: 1.08 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="relative w-10 h-10 md:w-11 md:h-11 rounded-full overflow-hidden border-2 border-white dark:border-white/90 bg-white dark:bg-zinc-900 flex items-center justify-center p-1 shadow-md shrink-0"
            >
              <Image 
                src="/images/a5_white.png" 
                alt="A5 Universe Logo" 
                fill 
                className="object-contain p-1.5 dark:invert-0 invert" 
              />
            </motion.div>
          </Link>
        </div>

        {/* Center Section: Windows 11 Taskbar Center Style */}
        <div className="hidden md:flex flex-1 items-center justify-center px-1 overflow-x-auto no-scrollbar">
          <nav 
            className="flex items-center justify-center gap-1 xl:gap-1.5"
            onMouseLeave={() => setHoveredTab(null)}
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
              const isHovered = hoveredTab === item.href;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onMouseEnter={() => setHoveredTab(item.href)}
                  className="relative flex items-center gap-1.5 px-2.5 py-2 xl:px-3.5 xl:py-2 rounded-xl text-xs xl:text-sm font-semibold transition-all duration-200 group z-10 whitespace-nowrap"
                >
                  {/* Animated Acrylic Hover Glow Pill (Framer Motion) */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        layoutId="taskbar-hover-pill"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ type: "spring", bounce: 0.25, duration: 0.35 }}
                        className="absolute inset-0 rounded-xl bg-primary/15 dark:bg-white/10 border border-primary/25 shadow-[0_0_15px_rgba(59,130,246,0.15)] -z-10"
                      />
                    )}
                  </AnimatePresence>

                  {/* Windows 11 Active Indicator Bottom Bar */}
                  {isActive && (
                    <motion.div 
                      layoutId="taskbar-active-bar"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-1 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]"
                    />
                  )}

                  {/* Icon with Windows-style bounce on hover */}
                  <motion.div
                    animate={{ y: isHovered ? -2 : 0, scale: isHovered ? 1.15 : 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className={`relative ${isActive ? "text-primary font-bold" : "text-muted-foreground"} ${item.color} transition-colors shrink-0`}
                  >
                    <Icon className="h-4 w-4" />
                  </motion.div>

                  {/* Text Label */}
                  <span className={`${isActive ? "text-foreground font-bold" : "text-muted-foreground group-hover:text-foreground"} transition-colors`}>
                    {item.name}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Section: Windows 11 System Tray (Theme Toggle + Clock) */}
        <div className="w-48 xl:w-64 flex items-center justify-end gap-2 md:gap-3 shrink-0 relative z-10">
          {/* System Clock Pill */}
          {timeStr && (
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-muted/50 border border-border/50 text-xs font-mono font-medium text-muted-foreground select-none shadow-inner">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span>{timeStr}</span>
            </div>
          )}

          {/* Theme Switcher Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-xl w-10 h-10 hover:bg-primary/10 hover:text-primary transition-all shadow-sm border border-transparent hover:border-primary/20 shrink-0"
            aria-label="Toggle theme"
            nativeButton={true}
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>

          {/* Mobile menu toggle button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden rounded-xl w-10 h-10 hover:bg-primary/10 shrink-0"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            nativeButton={true}
          >
            {mobileMenuOpen ? <X className="h-5 w-5 text-primary" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu Dropdown (Windows 11 Start Menu Style) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-b border-border/60 bg-background/95 backdrop-blur-2xl px-4 pt-3 pb-6 space-y-1.5 shadow-2xl"
          >
            <div className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <LayoutGrid className="w-3.5 h-3.5 text-primary" /> Navigation Menu
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-2xl text-base font-semibold transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-primary/15 to-primary/5 text-primary border border-primary/20 shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`p-2 rounded-xl ${isActive ? "bg-primary text-primary-foreground shadow-md" : "bg-muted text-foreground"}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span>{item.name}</span>
                  </div>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
                  )}
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
