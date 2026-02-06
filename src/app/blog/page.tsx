
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, User, ArrowRight, BookOpen } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import gsap from "gsap";

export default function BlogPage() {
  const containerRef = useRef(null);

  const posts = [
    {
      slug: "science-of-sun-protection",
      title: "The Science of Sun Protection",
      excerpt: "Understanding SPF, UVA/UVB rays, and why daily sunscreen is your skin's best friend.",
      date: "Oct 12, 2023",
      author: "Dr. Veena Gopinath",
      image: PlaceHolderImages.find(img => img.id === "blog-sun-protection")?.imageUrl,
      category: "Skincare"
    },
    {
      slug: "combatting-hair-loss",
      title: "Combatting Hair Loss: Modern Solutions",
      excerpt: "Explore the latest in PRP therapy and medical treatments for restoring hair density.",
      date: "Nov 05, 2023",
      author: "Dr. Veena Gopinath",
      image: PlaceHolderImages.find(img => img.id === "blog-hair-loss")?.imageUrl,
      category: "Hair Health"
    },
    {
      slug: "adult-acne-causes-treatments",
      title: "Adult Acne: Why It Happens and How to Treat It",
      excerpt: "It's not just for teenagers. Learn about hormonal triggers and effective clinical protocols.",
      date: "Dec 15, 2023",
      author: "Dr. Veena Gopinath",
      image: PlaceHolderImages.find(img => img.id === "blog-acne-adult")?.imageUrl,
      category: "Medical Dermatology"
    }
  ];

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".blog-header", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });

      gsap.from(".blog-card", {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        delay: 0.3
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="py-20 space-y-16 overflow-x-hidden">
      <div className="container mx-auto px-4 text-center space-y-4 blog-header">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-bold text-xs uppercase tracking-widest">
          <BookOpen className="h-4 w-4" />
          The Skin & Hair Journal
        </div>
        <h1 className="text-5xl font-headline font-bold text-primary">Latest Insights</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Expert advice, clinical tips, and the latest trends in dermatological science.
        </p>
      </div>

      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post, idx) => (
          <Card key={idx} className="blog-card flex flex-col overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2">
            <div className="relative h-56 w-full">
              <Image 
                src={post.image || "https://picsum.photos/seed/blog/800/600"} 
                alt={post.title} 
                fill 
                className="object-cover" 
              />
              <div className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                {post.category}
              </div>
            </div>
            <CardHeader className="p-6">
              <CardTitle className="text-2xl font-headline font-bold text-primary leading-tight hover:text-accent transition-colors">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </CardTitle>
              <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2">
                <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {post.date}</span>
                <span className="flex items-center gap-1"><User className="h-3 w-3" /> {post.author}</span>
              </div>
            </CardHeader>
            <CardContent className="p-6 pt-0 flex-grow">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {post.excerpt}
              </p>
            </CardContent>
            <CardFooter className="p-6 pt-0">
              <Button asChild variant="link" className="p-0 h-auto text-primary font-bold group">
                <Link href={`/blog/${post.slug}`} className="flex items-center gap-2">
                  Read More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
