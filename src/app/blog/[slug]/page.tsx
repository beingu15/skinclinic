
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Calendar, User, ArrowLeft, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import gsap from "gsap";

export default function BlogPostPage() {
  const containerRef = useRef(null);
  const params = useParams();
  const slug = params.slug as string;

  // Mock post data retrieval
  const posts = [
    {
      slug: "science-of-sun-protection",
      title: "The Science of Sun Protection",
      content: `
        <p>Sunscreen is perhaps the most critical component of any skincare routine. But do you really know how it works? SPF, or Sun Protection Factor, measures how well a sunscreen protects your skin from UVB rays—the kind that cause sunburn and skin cancer.</p>
        <h2>UVA vs. UVB</h2>
        <p>UVB rays damage the skin's surface, while UVA rays penetrate deeper, leading to premature aging and wrinkles. A "broad-spectrum" sunscreen is essential as it protects against both.</p>
        <h2>Application Tips</h2>
        <p>Most people apply only a fraction of the recommended amount. You need about two finger lengths for your face alone. Reapplication every two hours is non-negotiable if you are outdoors.</p>
      `,
      date: "Oct 12, 2023",
      author: "Dr. Veena Gopinath",
      image: PlaceHolderImages.find(img => img.id === "blog-sun-protection")?.imageUrl,
      category: "Skincare"
    },
    {
      slug: "combatting-hair-loss",
      title: "Combatting Hair Loss: Modern Solutions",
      content: `
        <p>Hair loss can be a distressing experience, but modern dermatology offers more hope than ever before. From medical-grade topical treatments to advanced clinical procedures, the path to restoration is personalized.</p>
        <h2>PRP Therapy</h2>
        <p>Platelet-Rich Plasma (PRP) therapy uses your own blood's growth factors to stimulate hair follicles. It's a natural, minimally invasive way to improve hair density and thickness.</p>
        <h2>Scalp Health</h2>
        <p>Often overlooked, the health of your scalp is the foundation for healthy hair. Conditions like seborrheic dermatitis or even excessive oil production can hinder hair growth.</p>
      `,
      date: "Nov 05, 2023",
      author: "Dr. Veena Gopinath",
      image: PlaceHolderImages.find(img => img.id === "blog-hair-loss")?.imageUrl,
      category: "Hair Health"
    }
  ];

  const post = posts.find(p => p.slug === slug) || posts[0];

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".post-content > *", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out"
      });
    }, containerRef);

    return () => ctx.revert();
  }, [post]);

  return (
    <div ref={containerRef} className="py-20 overflow-x-hidden">
      <div className="container mx-auto px-4 max-w-3xl">
        <Button asChild variant="ghost" className="mb-8 gap-2 hover:bg-primary/10 text-primary">
          <Link href="/blog"><ArrowLeft className="h-4 w-4" /> Back to Blog</Link>
        </Button>

        <div className="space-y-8 post-content">
          <div className="space-y-4 text-center">
            <span className="text-primary font-bold text-xs uppercase tracking-[0.2em]">{post.category}</span>
            <h1 className="text-4xl md:text-6xl font-headline font-bold text-foreground leading-tight">{post.title}</h1>
            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground border-y border-primary/10 py-4">
              <span className="flex items-center gap-2"><Calendar className="h-4 w-4" /> {post.date}</span>
              <span className="flex items-center gap-2"><User className="h-4 w-4" /> {post.author}</span>
            </div>
          </div>

          <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
            <Image src={post.image || "https://picsum.photos/seed/post/1200/675"} alt={post.title} fill className="object-cover" />
          </div>

          <div className="prose prose-orange max-w-none text-muted-foreground leading-relaxed text-lg space-y-6" dangerouslySetInnerHTML={{ __html: post.content }} />

          <div className="pt-12 border-t flex items-center justify-between">
            <div className="flex gap-4">
              <Button size="icon" variant="outline" className="rounded-full border-primary/20 text-primary"><Share2 className="h-4 w-4" /></Button>
            </div>
            <Button asChild className="bg-primary text-white font-headline rounded-xl px-8">
              <Link href="/booking">Consult Dr. Veena</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
