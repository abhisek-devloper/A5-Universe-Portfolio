import { BookOpen, Sparkles, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ResearchPage() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 md:px-6 py-24 text-center">
      <div className="relative mb-6 p-6 rounded-full bg-primary/10 text-primary border border-primary/20 animate-pulse">
        <BookOpen className="w-12 h-12" />
        <Sparkles className="w-5 h-5 absolute top-2 right-2 text-yellow-500 animate-spin" style={{ animationDuration: "3s" }} />
      </div>

      <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
        Research Portal
      </h1>

      <div className="max-w-md mx-auto p-6 rounded-2xl bg-muted/30 border border-border/50 mb-8 shadow-sm">
        <p className="text-lg font-medium text-foreground mb-1">
          No content available yet
        </p>
        <p className="text-sm text-muted-foreground">
          We are currently organizing our publications, AI experiments, and case studies. Please check back soon!
        </p>
      </div>

      <Button variant="outline" className="rounded-full" nativeButton={false} render={<Link href="/" />}>
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
      </Button>
    </div>
  );
}
