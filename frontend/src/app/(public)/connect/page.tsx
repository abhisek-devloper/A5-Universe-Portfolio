"use client";

import { useState } from "react";
import { 
  Mail, 
  MapPin, 
  Send, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  MessageSquare
} from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function ConnectPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setForm({ name: "", email: "", subject: "", message: "" });
      }, 5000);
    }
  };

  return (
    <div className="container mx-auto py-16 px-4 md:px-6 max-w-6xl">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
          <Sparkles className="w-4 h-4" /> Let&apos;s Connect
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
          Connect With Us
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          We are currently open for new opportunities, collaborations, and open-source contributions. Whether you have a question or just want to say hi, our inbox is always open!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Contact Details & Socials (5 Cols) */}
        <div className="lg:col-span-5 space-y-8">
          <Card className="overflow-hidden border-border/60 bg-background shadow-lg rounded-3xl p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2 flex items-center gap-2">
                <MessageSquare className="w-6 h-6 text-primary" /> Contact Details
              </h2>
              <p className="text-sm text-muted-foreground">
                Reach out to us directly through any of the channels below.
              </p>
            </div>

            <div className="space-y-5 pt-2">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email Us</p>
                  <a href="mailto:a5universe@gmail.com" className="text-base font-semibold text-foreground hover:text-primary transition-colors">
                    a5universe@gmail.com
                  </a>
                  <p className="text-xs text-muted-foreground mt-0.5">We reply within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Location</p>
                  <p className="text-base font-semibold text-foreground">
                    A5 Tech Labs, India
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">Available for remote & global collaborations</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-500 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Working Hours</p>
                  <p className="text-base font-semibold text-foreground">
                    Mon — Sat (9:00 AM – 6:00 PM IST)
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">Always monitoring urgent inquiries</p>
                </div>
              </div>
            </div>

            <hr className="border-border/40" />

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">
                Follow & Collaborate
              </p>
              <div className="flex items-center gap-3">
                {[
                  { icon: FaGithub, href: "https://github.com", label: "GitHub", color: "hover:bg-zinc-800 hover:text-white" },
                  { icon: FaLinkedin, href: "https://linkedin.com", label: "LinkedIn", color: "hover:bg-blue-600 hover:text-white" },
                  { icon: FaTwitter, href: "https://twitter.com", label: "Twitter", color: "hover:bg-sky-500 hover:text-white" },
                  { icon: FaInstagram, href: "https://instagram.com", label: "Instagram", color: "hover:bg-pink-600 hover:text-white" },
                ].map((social, i) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={i}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className={`w-11 h-11 rounded-2xl bg-muted/60 flex items-center justify-center text-foreground transition-all duration-300 shadow-sm ${social.color}`}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: Contact Form (7 Cols) */}
        <div className="lg:col-span-7">
          <Card className="overflow-hidden border-border/60 bg-background shadow-lg rounded-3xl p-8 md:p-10 relative">
            {submitted ? (
              <div className="py-16 text-center space-y-4 animate-in fade-in zoom-in duration-300">
                <div className="w-16 h-16 rounded-full bg-green-500/10 text-green-500 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Message Sent Successfully!</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Thank you for connecting with A5 Universe. We have received your message and will get back to you shortly.
                </p>
                <Button onClick={() => setSubmitted(false)} variant="outline" className="rounded-full mt-4" nativeButton={true}>
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-1">Send a Message</h2>
                  <p className="text-sm text-muted-foreground">
                    Fill out the form below and our team will get back to you as soon as possible.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-foreground">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-2xl bg-muted/40 border border-border/60 focus:border-primary focus:bg-background outline-none transition-all text-sm text-foreground placeholder:text-muted-foreground/60"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-foreground">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-2xl bg-muted/40 border border-border/60 focus:border-primary focus:bg-background outline-none transition-all text-sm text-foreground placeholder:text-muted-foreground/60"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-foreground">
                    Subject / Project Type
                  </label>
                  <input
                    type="text"
                    placeholder="Collaboration / Job Opportunity / General Inquiry"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-2xl bg-muted/40 border border-border/60 focus:border-primary focus:bg-background outline-none transition-all text-sm text-foreground placeholder:text-muted-foreground/60"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-foreground">
                    Your Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell us about your project, questions, or opportunity..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-2xl bg-muted/40 border border-border/60 focus:border-primary focus:bg-background outline-none transition-all text-sm text-foreground placeholder:text-muted-foreground/60 resize-none font-sans"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full rounded-full font-bold py-6 text-base bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 hover:opacity-95 text-white shadow-lg transition-all"
                  nativeButton={true}
                >
                  <Send className="w-5 h-5 mr-2" /> Send Message
                </Button>
              </form>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
