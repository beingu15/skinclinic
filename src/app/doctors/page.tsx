
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { GraduationCap, Award, Stethoscope, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import gsap from "gsap";

export default function DoctorsPage() {
  const containerRef = useRef(null);
  const doctor = PlaceHolderImages.find(img => img.id === "doctor-veena");

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".doctor-image", {
        x: -50,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
      });

      gsap.from(".doctor-info > *", {
        x: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out"
      });

      gsap.from(".philosophy-card", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".philosophy-section",
          start: "top 80%"
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="py-20 overflow-x-hidden">
      <div className="container mx-auto px-4 max-w-5xl space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="doctor-image relative aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
            {doctor && (
              <Image 
                src={doctor.imageUrl} 
                alt={doctor.description} 
                fill 
                className="object-cover"
                data-ai-hint={doctor.imageHint}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-10 left-10 text-white space-y-2">
              <h1 className="text-4xl font-headline font-bold">Dr. Veena Gopinath</h1>
              <p className="text-xl font-medium opacity-90">MD, Dermatologist</p>
            </div>
          </div>

          <div className="doctor-info space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-headline font-bold text-primary">Specialist Statement</h2>
              <p className="text-lg text-muted-foreground leading-relaxed italic">
                "Healthy skin is a reflection of overall wellness. My mission is to combine scientific excellence with personalized care to help my patients feel confident and radiant in their own skin."
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-2xl text-primary">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Qualifications</h3>
                  <p className="text-sm text-muted-foreground">MD in Dermatology, Venereology, and Leprosy from Prestigious Medical College, Bangalore. MBBS with Distinction.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-2xl text-primary">
                  <Stethoscope className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Experience</h3>
                  <p className="text-sm text-muted-foreground">Over 15 years of clinical practice in medical and cosmetic dermatology. Senior consultant at Dr. Veena's Skin Clinic for 8 years.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-2xl text-primary">
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Specializations</h3>
                  <p className="text-sm text-muted-foreground">Advanced Acne Therapy, Laser Resurfacing, Injectable Aesthetics, and Pediatric Dermatology.</p>
                </div>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-headline">
                <Link href="/booking">Schedule Consultation</Link>
              </Button>
              <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/10">
                <Mail className="mr-2 h-4 w-4" /> Get in Touch
              </Button>
            </div>
          </div>
        </div>

        <div className="philosophy-section bg-muted p-12 rounded-[2rem] space-y-8">
          <h2 className="text-3xl font-headline font-bold text-primary text-center">Clinical Philosophy</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: "Personalized Care", desc: "No two skin types are the same. Every treatment plan is uniquely crafted for you." },
              { title: "Evidence Based", desc: "We only use treatments and technologies backed by rigorous scientific research." },
              { title: "Safety First", desc: "Your health and safety are our top priorities in every procedure we perform." }
            ].map((p, i) => (
              <div key={i} className="philosophy-card text-center space-y-3">
                <div className="h-2 w-12 bg-accent mx-auto rounded-full" />
                <h3 className="text-xl font-bold text-foreground">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
