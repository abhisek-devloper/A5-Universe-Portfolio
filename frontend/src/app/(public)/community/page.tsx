import { Users, Sparkles, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CommunityPage() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 md:px-6 py-24 text-center">
      <div className="relative mb-6 p-6 rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/20 animate-pulse">
        <Users className="w-12 h-12" />
        <Sparkles className="w-5 h-5 absolute top-2 right-2 text-yellow-500 animate-spin" style={{ animationDuration: "3s" }} />
      </div>

      <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
        Developer Community
      </h1>

      <div className="max-w-md mx-auto p-6 rounded-2xl bg-muted/30 border border-border/50 mb-8 shadow-sm">
        <p className="text-lg font-medium text-foreground mb-1">
          No content available yet
        </p>
        <p className="text-sm text-muted-foreground">
          Our discussion forums, Q&A sessions, and collaborative workspaces are launching soon. Stay tuned!
        </p>
      </div>

      <Button variant="outline" className="rounded-full" nativeButton={false} render={<Link href="/" />}>
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
      </Button>
    </div>
  );
}
