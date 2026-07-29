import Link from "next/link";
import { Mail, Globe } from "lucide-react";
import { FaGithub, FaTwitter, FaLinkedin, FaYoutube } from "react-icons/fa6";
import Image from "next/image";

const mainLinks = [
  { name: "Projects", href: "/projects" },
  { name: "Research", href: "/research" },
  { name: "News & Blog", href: "/blog" },
  { name: "Community", href: "/community" },
  { name: "Courses", href: "/courses" },
  { name: "Connect", href: "/connect" },
];

const socialLinks = [
  { name: "GitHub", href: "https://github.com/abhisek", icon: FaGithub },
  { name: "LinkedIn", href: "https://linkedin.com/in/abhisek", icon: FaLinkedin },
  { name: "Twitter", href: "https://twitter.com/abhisek", icon: FaTwitter },
  { name: "YouTube", href: "https://youtube.com/abhisek", icon: FaYoutube },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border/40 bg-white/50 dark:bg-zinc-950/50 backdrop-blur-xl supports-[backdrop-filter]:bg-white/30 dark:supports-[backdrop-filter]:bg-zinc-950/30">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          
          {/* Brand & Mission Section */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="inline-block group">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-white/20 dark:border-white/10 bg-white dark:bg-zinc-900 shadow-sm group-hover:shadow-md transition-all">
                  <Image 
                    src="/images/a5_white.png" 
                    alt="A5 Universe Logo" 
                    fill 
                    className="object-contain p-1.5 dark:invert-0 invert transition-transform group-hover:scale-110" 
                  />
                </div>
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-zinc-900 to-zinc-600 dark:from-white dark:to-zinc-400">
                  A5 Universe
                </span>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
              A complete Developer Ecosystem Platform showcasing skills, projects, research, blogs, and community engagement. Modernizing the digital frontier.
            </p>
            <div className="flex items-center gap-4 pt-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900/50 text-muted-foreground hover:text-primary hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
                    aria-label={social.name}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold tracking-wider uppercase text-zinc-900 dark:text-zinc-100">
              Ecosystem
            </h3>
            <ul className="space-y-2.5">
              {mainLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary hover:underline underline-offset-4 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Legal Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold tracking-wider uppercase text-zinc-900 dark:text-zinc-100">
              Reach Out
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="mailto:hello@a5universe.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <Mail className="w-4 h-4" />
                  <span>hello@a5universe.com</span>
                </a>
              </li>
              <li>
                <a href="https://a5universe.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <Globe className="w-4 h-4" />
                  <span>a5universe.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Section */}
        <div className="mt-12 md:mt-16 pt-6 border-t border-border/40 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {currentYear} A5 Universe. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
