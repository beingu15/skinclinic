
"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Sparkles, Wand2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { upscaleImage } from "@/ai/flows/upscale-before-and-after-images";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function GalleryPage() {
  const containerRef = useRef(null);
  const [upscalingId, setUpscalingId] = useState<string | null>(null);
  const [upscaledImages, setUpscaledImages] = useState<Record<string, string>>({});

  const galleryItems = [
    {
      id: "item1",
      title: "Acne Clear Program",
      description: "6 weeks of medical treatment and chemical peels.",
      before: PlaceHolderImages.find(img => img.id === "gallery-acne-before")?.imageUrl || null,
      after: PlaceHolderImages.find(img => img.id === "gallery-acne-after")?.imageUrl || null
    },
    {
      id: "item2",
      title: "Scar Resurfacing",
      description: "CO2 Laser treatment results after 3 sessions.",
      before: PlaceHolderImages.find(img => img.id === "gallery-scar-before")?.imageUrl || null,
      after: PlaceHolderImages.find(img => img.id === "gallery-scar-after")?.imageUrl || null
    }
  ];

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".gallery-header", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });

      const items = gsap.utils.toArray(".gallery-item");
      items.forEach((item: any) => {
        gsap.from(item, {
          y: 60,
          opacity: 0,
          duration: 1,
          scrollTrigger: {
            trigger: item,
            start: "top 85%"
          }
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleUpscale = async (id: string, imageUrl: string | null) => {
    if (!imageUrl) return;
    try {
      setUpscalingId(id);
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = async () => {
        const base64data = reader.result as string;
        const result = await upscaleImage({ imageDataUri: base64data });
        setUpscaledImages(prev => ({ ...prev, [id]: result.upscaledImageDataUri }));
        setUpscalingId(null);
      };
    } catch (error) {
      console.error("Upscaling failed:", error);
      setUpscalingId(null);
    }
  };

  return (
    <div ref={containerRef} className="py-20 space-y-16 overflow-x-hidden">
      <div className="container mx-auto px-4 text-center space-y-4 gallery-header">
        <h1 className="text-5xl font-headline font-bold text-primary">Transformation Gallery</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Real results from our patients. Witness the power of professional skin care.
        </p>
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full text-accent font-bold text-sm">
          <Wand2 className="h-4 w-4" />
          AI-Powered Image Upscaling Enabled
        </div>
      </div>

      <div className="container mx-auto px-4 space-y-20">
        {galleryItems.map((item) => (
          <div key={item.id} className="gallery-item grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-headline font-bold text-primary">{item.title}</h2>
              <p className="text-lg text-muted-foreground">{item.description}</p>
              <div className="flex items-center gap-4 p-4 bg-muted rounded-2xl border-l-4 border-accent">
                <Sparkles className="h-6 w-6 text-accent" />
                <p className="text-sm italic">"Notice the significant improvement in skin texture and clarity after our personalized protocol."</p>
              </div>
              <Button 
                variant="outline" 
                className="gap-2 font-headline border-primary text-primary hover:bg-primary/10"
                onClick={() => handleUpscale(item.id, item.after)}
                disabled={upscalingId === item.id || !item.after}
              >
                {upscalingId === item.id ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    AI is Enhancing Details...
                  </>
                ) : (
                  <>
                    <Wand2 className="h-4 w-4" />
                    Enhance After Image with AI
                  </>
                )}
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-3">
                <span className="text-sm font-bold tracking-widest uppercase text-muted-foreground block text-center">Before</span>
                <div className="relative aspect-square rounded-3xl overflow-hidden shadow-lg border-2 border-primary/20 bg-muted">
                  {item.before ? (
                    <Image src={item.before} alt="Before" fill className="object-cover" />
                  ) : (
                    <div className="w-full h-full bg-muted flex items-center justify-center text-xs text-muted-foreground">No Image</div>
                  )}
                </div>
              </div>
              <div className="space-y-3">
                <span className="text-sm font-bold tracking-widest uppercase text-accent block text-center">After</span>
                <div className="relative aspect-square rounded-3xl overflow-hidden shadow-lg border-2 border-accent/40 bg-muted">
                  {(upscaledImages[item.id] || item.after) ? (
                    <Image 
                      src={upscaledImages[item.id] || item.after || "https://picsum.photos/seed/after/800/800"} 
                      alt="After" 
                      fill 
                      className={`object-cover transition-opacity duration-500 ${upscalingId === item.id ? 'opacity-50' : 'opacity-100'}`} 
                    />
                  ) : (
                    <div className="w-full h-full bg-muted flex items-center justify-center text-xs text-muted-foreground">No Image</div>
                  )}
                  {upscaledImages[item.id] && (
                    <div className="absolute top-2 right-2 bg-accent text-white text-[10px] px-2 py-1 rounded-full font-bold">
                      AI ENHANCED
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
