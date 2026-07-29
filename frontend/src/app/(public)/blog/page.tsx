"use client";

import { useState } from "react";
import Image from "next/image";
import { 
  Heart, 
  MessageCircle, 
  Send, 
  Bookmark, 
  MoreHorizontal, 
  Sparkles,
  CheckCircle2
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const initialPosts = [
  {
    id: 1,
    author: "a5_universe",
    name: "Abhisek Gochhayat",
    avatar: "/images/profile_pic.jpg",
    location: "A5 Tech Labs, India",
    image: "/images/bg.jpg",
    likes: 1248,
    caption: "Excited to unveil the new A5 Universe Developer Ecosystem! 🚀 We are migrating our full stack to Next.js 15 with supercharged AI features, Android APK downloads, and interactive dashboards.",
    hashtags: "#NextJS #React #Developer #FullStack #AI #Android",
    time: "2 HOURS AGO",
    isLiked: false,
    isBookmarked: false,
  },
  {
    id: 2,
    author: "a5_universe",
    name: "Abhisek Gochhayat",
    avatar: "/images/profile_pic.jpg",
    location: "Android Studio / Play Console",
    image: "/images/bg.jpg",
    likes: 856,
    caption: "Loop - Chat App & HD5 Wallpaper APKs are now live on our Projects section! 📱 Directly download, install, and test real-time group chats and high-definition mobile wallpapers.",
    hashtags: "#AndroidDev #Kotlin #MobileApps #APK #OpenSource",
    time: "1 DAY AGO",
    isLiked: true,
    isBookmarked: true,
  },
  {
    id: 3,
    author: "a5_universe",
    name: "Abhisek Gochhayat",
    avatar: "/images/profile_pic.jpg",
    location: "AI & Machine Learning Lab",
    image: "/images/bg.jpg",
    likes: 2190,
    caption: "Deep diving into Brain Tumor classification using Hybrid Model 2 (Fractal features + EfficientNet-B3). The evaluation metrics and confusion matrices are showing remarkable precision! 🧠💡",
    hashtags: "#MachineLearning #DeepLearning #AI #HealthcareAI #Python",
    time: "3 DAYS AGO",
    isLiked: false,
    isBookmarked: false,
  },
];

export default function NewsPage() {
  const [posts, setPosts] = useState(initialPosts);

  const toggleLike = (id: number) => {
    setPosts(posts.map(post => {
      if (post.id === id) {
        return {
          ...post,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1,
          isLiked: !post.isLiked,
        };
      }
      return post;
    }));
  };

  const toggleBookmark = (id: number) => {
    setPosts(posts.map(post => {
      if (post.id === id) {
        return {
          ...post,
          isBookmarked: !post.isBookmarked,
        };
      }
      return post;
    }));
  };

  return (
    <div className="container mx-auto py-16 px-4 md:px-6 max-w-2xl">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
          <Sparkles className="w-4 h-4" /> Instagram-Style Feed
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-3">
          News & Information
        </h1>
        <p className="text-muted-foreground text-lg">
          Latest developer stories, tech updates, and project announcements from A5 Universe.
        </p>
      </div>

      {/* Feed */}
      <div className="space-y-8">
        {posts.map((post) => (
          <Card key={post.id} className="overflow-hidden border-border/60 bg-background shadow-md hover:shadow-lg transition-shadow rounded-2xl">
            {/* Post Header */}
            <div className="flex items-center justify-between p-4 border-b border-border/40">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-primary/30">
                  <Image src={post.avatar} alt={post.name} fill className="object-cover" />
                </div>
                <div>
                  <div className="flex items-center gap-1 font-semibold text-sm text-foreground">
                    <span>{post.author}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 fill-blue-500/20" />
                  </div>
                  <p className="text-xs text-muted-foreground">{post.location}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="rounded-full w-8 h-8 text-muted-foreground" nativeButton={true}>
                <MoreHorizontal className="w-5 h-5" />
              </Button>
            </div>

            {/* Post Image */}
            <div className="relative w-full aspect-[4/3] bg-muted overflow-hidden group">
              <Image 
                src={post.image} 
                alt="Post Media" 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <p className="text-white font-medium text-sm drop-shadow-md">
                  {post.name} • A5 Universe Official Update
                </p>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="p-4 pb-2 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => toggleLike(post.id)}
                  className="transition-transform active:scale-125 focus:outline-none"
                  aria-label="Like post"
                >
                  <Heart className={`w-6 h-6 transition-colors ${post.isLiked ? "fill-red-500 text-red-500" : "text-foreground hover:text-muted-foreground"}`} />
                </button>
                <button className="text-foreground hover:text-muted-foreground transition-colors focus:outline-none" aria-label="Comment">
                  <MessageCircle className="w-6 h-6" />
                </button>
                <button className="text-foreground hover:text-muted-foreground transition-colors focus:outline-none" aria-label="Share">
                  <Send className="w-6 h-6" />
                </button>
              </div>
              <button 
                onClick={() => toggleBookmark(post.id)}
                className="text-foreground hover:text-muted-foreground transition-colors focus:outline-none"
                aria-label="Bookmark post"
              >
                <Bookmark className={`w-6 h-6 transition-colors ${post.isBookmarked ? "fill-foreground text-foreground" : ""}`} />
              </button>
            </div>

            {/* Likes & Caption */}
            <div className="px-4 pb-4 space-y-1.5 text-sm">
              <p className="font-bold text-foreground">
                {post.likes.toLocaleString()} likes
              </p>
              <p className="text-foreground/90 leading-relaxed">
                <span className="font-bold mr-2 text-foreground">{post.author}</span>
                {post.caption}
              </p>
              <p className="text-blue-500 font-medium text-xs pt-0.5">
                {post.hashtags}
              </p>
              <p className="text-[11px] font-semibold tracking-wider text-muted-foreground pt-1">
                {post.time}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
