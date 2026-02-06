
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowRight, 
  CheckCircle2, 
  Star, 
  Sparkles, 
  Quote, 
  Zap, 
  Heart, 
  Award,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-clinic");
  const treatmentWomanImage = PlaceHolderImages.find(img => img.id === "about-treatment-woman");
  const doctorImage = PlaceHolderImages.find(img => img.id === "doctor-veena");
  const whyUsImage = PlaceHolderImages.find(img => img.id === "service-facial");

  const testimonials = [
    {
      quote: "Dr. Veena is the best doctor that exists in Angamaly today. You can very well go to her and trust that she will give you the best solution to all your problems.",
      name: "Lakshmi Menon",
      role: "Airhostess",
      initials: "LM",
      image: PlaceHolderImages.find(img => img.id === "testimonial-1"),
      overlayText: "I am really impressed with the results. My skin patches were cleared within a few sessions.",
      overlayAuthor: "Layan, Doctor"
    },
    {
      quote: "I had severe acne issues for years. Dr. Veena's personalized treatment plan changed my life. I finally have the confidence to step out without makeup.",
      name: "Rahul Sharma",
      role: "Marketing Executive",
      initials: "RS",
      image: PlaceHolderImages.find(img => img.id === "testimonial-2") || PlaceHolderImages.find(img => img.id === "testimonial-1"),
      overlayText: "The medical facials here are truly transformative. The best skin care experience I've had.",
      overlayAuthor: "Anjali, Student"
    }
  ];

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Hero Animations
      gsap.from(".hero-text > *", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
      });

      gsap.from(".hero-image-bg", {
        scale: 1.1,
        opacity: 0,
        duration: 1.5,
        ease: "power2.out"
      });

      // Section Reveals
      const revealElements = gsap.utils.toArray(".reveal-item");
      revealElements.forEach((el: any) => {
        gsap.from(el, {
          y: 60,
          opacity: 0,
          duration: 1,
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        });
      });

      // Stats Counting Effect
      const stats = gsap.utils.toArray(".stat-number");
      stats.forEach((stat: any) => {
        gsap.from(stat, {
          textContent: 0,
          duration: 2,
          ease: "power1.out",
          scrollTrigger: {
            trigger: stat,
            start: "top 90%"
          },
          snap: { textContent: 1 },
        });
      });

      // Floating Image Animation
      gsap.to(".floating-img", {
        y: -15,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="flex flex-col gap-0 pb-20 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 -z-20 hero-image-bg">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-white/60 md:bg-white/40 backdrop-blur-[2px]" />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
        </div>

        <div className="container mx-auto px-4 z-10">
          <div className="max-w-3xl hero-text space-y-8 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary/10 rounded-full text-primary font-bold text-sm border border-primary/20 shadow-sm backdrop-blur-md">
              <Sparkles className="h-4 w-4" />
              Advanced Dermatological Care in Angamaly
            </div>
            <h1 className="text-5xl md:text-8xl font-headline font-bold text-foreground leading-[1.05] tracking-tight">
              Reveal Your Skin's <br />
              <span className="text-primary italic">Inner Secret</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-xl mx-auto md:mx-0 leading-relaxed font-medium">
              Experience world-class dermatological care by Dr. Veena Gopinath. We combine advanced science with a gentle touch to bring out your natural glow.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start pt-6">
              <Button asChild size="lg" className="bg-primary text-primary-foreground font-headline hover:bg-primary/90 text-xl px-10 py-8 rounded-2xl shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-1">
                <Link href="/booking">Book Your Session</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-white/80 backdrop-blur-sm border-primary/30 text-primary hover:bg-primary/5 text-xl px-10 py-8 rounded-2xl transition-all">
                <Link href="/services">Our Treatments</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-20 bg-white border-y border-primary/5">
         <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
               {[
                  { label: "Years Experience", value: 15, suffix: "+", icon: <Award className="h-6 w-6" /> },
                  { label: "Treatments Done", value: 50, suffix: "k+", icon: <Zap className="h-6 w-6" /> },
                  { label: "Patient Satisfaction", value: 99, suffix: "%", icon: <Heart className="h-6 w-6" /> },
                  { label: "Expert Awards", value: 10, suffix: "+", icon: <Star className="h-6 w-6" /> }
               ].map((stat, i) => (
                  <div key={i} className="text-center space-y-3 reveal-item group">
                     <div className="h-14 w-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-4 transition-transform group-hover:rotate-12 group-hover:scale-110">
                        {stat.icon}
                     </div>
                     <p className="text-5xl font-headline font-bold text-primary">
                        <span className="stat-number">{stat.value}</span>{stat.suffix}
                     </p>
                     <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em]">{stat.label}</p>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* Editorial Section - More About Us */}
      <section className="bg-secondary/20 py-32 overflow-hidden relative">
        <div className="container mx-auto px-4 text-center space-y-12 relative z-10">
          <div className="space-y-4 reveal-item">
            <p className="text-primary font-bold tracking-[0.3em] uppercase text-xs">A New Approach</p>
            <h2 className="text-6xl md:text-8xl font-headline font-bold text-foreground leading-tight">
              Personalized <br />
              <span className="italic font-normal text-primary underline decoration-primary/20 underline-offset-8">skincare</span>
            </h2>
          </div>

          <div className="relative mx-auto max-w-lg reveal-item pt-10">
            <div className="relative aspect-square md:aspect-[4/5] rounded-[12rem] md:rounded-[18rem] overflow-hidden bg-white border-[16px] border-white shadow-2xl shadow-primary/10 floating-img">
              {treatmentWomanImage && (
                <Image
                  src={treatmentWomanImage.imageUrl}
                  alt={treatmentWomanImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={treatmentWomanImage.imageHint}
                />
              )}
            </div>
            {/* Stamp */}
            <div className="absolute -bottom-16 -right-12 md:-right-24 w-56 h-56 md:w-80 md:h-80 select-none opacity-90 pointer-events-none">
              <svg viewBox="0 0 200 200" className="w-full h-full animate-[spin_30s_linear_infinite]">
                <path id="circlePath1" d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0" className="fill-none" />
                <text className="text-[14px] font-bold fill-primary tracking-[0.25em] uppercase">
                  <textPath href="#circlePath1" startOffset="0%">* Skin Secret * Skin Secret * Skin Secret * Skin Secret</textPath>
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center reveal-item">
             <div className="relative">
                <div className="absolute -inset-6 bg-primary/10 rounded-[4rem] rotate-3 -z-10" />
                <div className="relative w-full aspect-video md:aspect-[3/2] rounded-[4rem] overflow-hidden bg-secondary/30 shadow-2xl border-8 border-white">
                  {whyUsImage && (
                    <Image
                      src={whyUsImage.imageUrl}
                      alt="Why Choose Us"
                      fill
                      className="object-cover"
                      data-ai-hint={whyUsImage.imageHint}
                    />
                  )}
                </div>
             </div>
             <div className="space-y-8">
                <h3 className="text-5xl font-headline font-bold text-foreground">World-Class Technology</h3>
                <p className="text-xl text-muted-foreground leading-relaxed font-medium">
                  We invest only in technologies that are globally trusted, FDA-cleared, and clinically validated. Our clinic is equipped with state-of-the-art laser and skin assessment systems.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                   {["FDA Approved", "Gold Standard Lasers", "Minimal Downtime", "Evidence Based"].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 font-bold text-foreground text-lg">
                         <CheckCircle2 className="h-6 w-6 text-primary" /> {item}
                      </li>
                   ))}
                </ul>
             </div>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel - Refined Layout */}
      <section className="py-32 bg-secondary/10 overflow-hidden relative">
        <div className="container mx-auto px-4">
          <Carousel className="w-full" opts={{ loop: true }}>
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index}>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center px-4">
                    {/* Content Column */}
                    <div className="space-y-10 order-2 lg:order-1">
                      <div className="space-y-4">
                        <p className="text-primary font-bold tracking-[0.3em] text-xs uppercase">Patient Testimonials</p>
                        <h2 className="text-6xl md:text-8xl font-headline font-bold text-foreground leading-[1] tracking-tight">
                          Real Skin <br />
                          <span className="italic font-normal text-primary">Success Stories</span>
                        </h2>
                      </div>
                      
                      <div className="relative pt-8">
                         <Quote className="h-24 w-24 text-primary/10 absolute -top-12 -left-8" />
                         <div className="space-y-10 relative z-10">
                            <p className="text-2xl md:text-3xl text-foreground leading-relaxed font-body italic font-medium">
                              "{testimonial.quote}"
                            </p>
                            <div className="flex items-center gap-6 pt-10 border-t border-primary/20">
                               <div className="h-16 w-16 md:h-20 md:w-20 rounded-2xl bg-primary flex items-center justify-center text-white font-bold text-2xl md:text-3xl shadow-xl shadow-primary/20 transform rotate-3">
                                 {testimonial.initials}
                               </div>
                               <div>
                                  <p className="text-2xl md:text-3xl font-bold text-foreground">{testimonial.name}</p>
                                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.3em]">{testimonial.role}</p>
                               </div>
                            </div>
                         </div>
                      </div>

                      <div className="flex items-center gap-6 pt-8">
                         <CarouselPrevious className="static translate-y-0 h-16 w-16 rounded-full border-2 border-primary/20 text-primary hover:bg-primary/5 transition-all" />
                         <CarouselNext className="static translate-y-0 h-16 w-16 rounded-full border-2 border-primary/20 text-primary hover:bg-primary/5 transition-all" />
                      </div>
                    </div>

                    {/* Image Column */}
                    <div className="relative order-1 lg:order-2 reveal-item">
                       <div className="absolute -inset-4 md:-inset-8 bg-primary/5 rounded-[4rem] md:rounded-[5rem] -rotate-3 -z-10" />
                       <div className="relative aspect-[4/5] rounded-[4rem] md:rounded-[5rem] overflow-hidden border-[12px] md:border-[16px] border-white shadow-2xl">
                          {testimonial.image && (
                            <Image 
                              src={testimonial.image.imageUrl} 
                              alt={testimonial.image.description} 
                              fill 
                              className="object-cover"
                            />
                          )}
                          <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10 bg-white/95 backdrop-blur-xl p-6 md:p-8 rounded-[2.5rem] md:rounded-[3rem] border border-primary/5 shadow-2xl">
                             <div className="flex gap-1 text-accent mb-4">
                                {[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 md:h-5 md:w-5 fill-current" />)}
                             </div>
                             <p className="text-base md:text-lg font-bold text-foreground italic leading-relaxed">"{testimonial.overlayText}"</p>
                             <p className="mt-4 text-[10px] md:text-xs font-bold text-primary uppercase tracking-[0.2em]">— {testimonial.overlayAuthor}</p>
                          </div>
                       </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container mx-auto px-4 my-32 reveal-item">
        <div className="bg-primary rounded-[4rem] md:rounded-[5rem] p-12 md:p-24 text-center space-y-10 text-primary-foreground shadow-3xl relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
             <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs><pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1"/></pattern></defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
             </svg>
          </div>
          <div className="relative z-10 space-y-8">
            <h2 className="text-5xl md:text-8xl font-headline font-bold leading-none tracking-tighter">
              Ready to reveal your <br /> skin's secret?
            </h2>
            <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto font-medium leading-relaxed">
              Join thousands of happy patients in Angamaly. Book your consultation today and start your journey towards healthy, radiant skin.
            </p>
            <div className="pt-8">
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/95 rounded-[2rem] px-12 py-8 text-2xl font-headline shadow-2xl transition-all hover:scale-105">
                <Link href="/booking">Book Your Appointment</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
