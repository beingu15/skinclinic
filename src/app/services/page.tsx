
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Zap, Droplets, Smile, ShieldAlert } from "lucide-react";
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
      description: "Diagnosis and treatment of various skin conditions like acne, psoriasis, eczema, and rosacea.",
      icon: <ShieldAlert className="h-8 w-8 text-accent" />,
      image: PlaceHolderImages.find(img => img.id === "service-facial")?.imageUrl,
      features: ["Acne Management", "Skin Cancer Screening", "Eczema Treatment", "Psoriasis Care"]
    },
    {
      title: "Laser Treatments",
      description: "Advanced laser technology for hair removal, scar reduction, and skin resurfacing.",
      icon: <Zap className="h-8 w-8 text-accent" />,
      image: PlaceHolderImages.find(img => img.id === "service-laser")?.imageUrl,
      features: ["Laser Hair Removal", "Carbon Peel", "Scar Revision", "Tattoo Removal"]
    },
    {
      title: "Aesthetic Procedures",
      description: "Non-surgical enhancements to maintain a youthful and refreshed appearance.",
      icon: <Smile className="h-8 w-8 text-accent" />,
      image: PlaceHolderImages.find(img => img.id === "service-peel")?.imageUrl,
      features: ["Chemical Peels", "HydraFacials", "Microdermabrasion", "Mesotherapy"]
    },
    {
      title: "Hair & Scalp",
      description: "Comprehensive care for hair loss and scalp conditions using the latest therapies.",
      icon: <Droplets className="h-8 w-8 text-accent" />,
      image: "https://picsum.photos/seed/hair1/800/600",
      features: ["PRP Therapy", "Hair Loss Consultation", "Scalp Micropigmentation", "Dandruff Control"]
    }
  ];

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".service-header", {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
      });

      gsap.from(".service-card", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".service-grid",
          start: "top 80%"
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="py-20 space-y-16 overflow-x-hidden">
      <div className="container mx-auto px-4 text-center space-y-4 service-header">
        <h1 className="text-5xl font-headline font-bold text-primary">Our Services</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          We offer a comprehensive range of dermatological and aesthetic treatments using cutting-edge technology.
        </p>
      </div>

      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10 service-grid">
        {services.map((service, idx) => (
          <Card key={idx} className="service-card overflow-hidden border-none shadow-xl hover:shadow-2xl transition-shadow flex flex-col">
            <div className="relative h-64 w-full">
              <Image 
                src={service.image || "https://picsum.photos/seed/default/800/600"} 
                alt={service.title} 
                fill 
                className="object-cover" 
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur p-3 rounded-full shadow-lg">
                {service.icon}
              </div>
            </div>
            <CardHeader className="p-8">
              <CardTitle className="text-3xl font-headline font-bold text-primary">{service.title}</CardTitle>
              <CardDescription className="text-lg mt-2">{service.description}</CardDescription>
            </CardHeader>
            <CardContent className="p-8 pt-0 flex-grow">
              <div className="grid grid-cols-2 gap-3 mb-8">
                {service.features.map((feature, fidx) => (
                  <div key={fidx} className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {feature}
                  </div>
                ))}
              </div>
              <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-headline">
                <Link href="/booking">Book Service</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
