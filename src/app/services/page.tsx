
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Zap, Droplets, Smile, ShieldAlert, Sparkles, Heart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ServicesPage() {
  const containerRef = useRef(null);

  const services = [
    {
      title: "Medical Dermatology",
      description: "Advanced clinical diagnosis and evidence-based treatments for all dermatological conditions.",
      icon: <ShieldAlert className="h-8 w-8 text-accent" />,
      image: PlaceHolderImages.find(img => img.id === "service-facial")?.imageUrl,
      features: ["Advanced Acne Therapy", "Chronic Eczema Management", "Psoriasis Treatment", "Fungal Infection Control"]
    },
    {
      title: "Laser & Aesthetic Tech",
      description: "Harnessing the power of light and technology for safe, effective skin transformation.",
      icon: <Zap className="h-8 w-8 text-accent" />,
      image: PlaceHolderImages.find(img => img.id === "service-laser")?.imageUrl,
      features: ["Gold Standard Laser Hair Removal", "Carbon Peel for Glow", "Laser Scar Reduction", "Skin Resurfacing"]
    },
    {
      title: "Hair & Scalp Health",
      description: "Comprehensive hair restoration protocols including medical therapy and biological stimulators.",
      icon: <Droplets className="h-8 w-8 text-accent" />,
      image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxoYWlyJTIwdHJlYXRtZW50fGVufDB8fHx8MTc3MDM1MDIxMnww",
      features: ["Platelet-Rich Plasma (PRP)", "Medical Hair Loss Control", "Dandruff & Scalp Care", "Mesotherapy for Hair"]
    },
    {
      title: "Medi-Facials & Rejuvenation",
      description: "Physician-supervised facial treatments that deliver visible medical-grade results.",
      icon: <Smile className="h-8 w-8 text-accent" />,
      image: PlaceHolderImages.find(img => img.id === "service-peel")?.imageUrl,
      features: ["Medical Chemical Peels", "Hydra-Rejuvenation", "Anti-Aging Protocols", "Skin Brightening"]
    }
  ];

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".service-header", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });

      const cards = gsap.utils.toArray(".service-card");
      cards.forEach((card: any) => {
        gsap.from(card, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: card,
            start: "top 85%"
          }
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="py-20 space-y-20 overflow-x-hidden">
      <div className="container mx-auto px-4 text-center space-y-6 service-header">
        <div className="flex justify-center">
           <div className="inline-flex items-center gap-2 px-6 py-2 bg-accent/10 rounded-full text-accent font-bold text-sm border border-accent/20">
              <Sparkles className="h-4 w-4" />
              Comprehensive Dermatological Care
           </div>
        </div>
        <h1 className="text-5xl md:text-7xl font-headline font-bold text-primary">Our Specialized Care</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          From medical dermatology to advanced hair restoration, we offer a complete suite of treatments tailored to your unique biology.
        </p>
      </div>

      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 service-grid">
        {services.map((service, idx) => (
          <Card key={idx} className="service-card flex flex-col group overflow-hidden border-none shadow-2xl hover:shadow-primary/5 transition-all duration-500">
            <div className="relative h-80 w-full overflow-hidden">
              <Image 
                src={service.image || "https://picsum.photos/seed/default/800/600"} 
                alt={service.title} 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-6 left-6 text-white transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                 <p className="font-bold flex items-center gap-2"><Heart className="h-4 w-4 text-accent fill-current" /> Personalized Plan Included</p>
              </div>
            </div>
            <CardHeader className="p-8 pb-4">
              <div className="h-14 w-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-6 text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
              <CardTitle className="text-3xl font-headline font-bold text-primary">{service.title}</CardTitle>
              <CardDescription className="text-lg mt-3 leading-relaxed">{service.description}</CardDescription>
            </CardHeader>
            <CardContent className="p-8 pt-0 flex-grow">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {service.features.map((feature, fidx) => (
                  <div key={fidx} className="flex items-center gap-3 text-sm font-bold text-muted-foreground">
                    <div className="h-2 w-2 rounded-full bg-accent" />
                    {feature}
                  </div>
                ))}
              </div>
              <Button asChild className="w-full bg-primary text-white hover:bg-primary/90 font-headline py-7 text-lg rounded-2xl shadow-lg">
                <Link href="/booking">Book Your Session</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
