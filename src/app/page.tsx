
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
  BookOpen,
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
  
  const treatmentWomanImage = PlaceHolderImages.find(img => img.id === "about-treatment-woman");
  const whyUsImage = PlaceHolderImages.find(img => img.id === "service-facial");
  const doctorVeenaImage = PlaceHolderImages.find(img => img.id === "doctor-veena");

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
    },
    {
      quote: "The laser treatments are painless and very effective. I saw visible changes from the first session itself. Highly recommended!",
      name: "Sandeep Nair",
      role: "Software Engineer",
      initials: "SN",
      image: PlaceHolderImages.find(img => img.id === "testimonial-3") || PlaceHolderImages.find(img => img.id === "testimonial-1"),
      overlayText: "Professional atmosphere and very hygiene-conscious clinic.",
      overlayAuthor: "Meera, Designer"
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

      // Section Reveals
      const revealElements = gsap.utils.toArray(".reveal-item");
      revealElements.forEach((el: any) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 1,
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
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
    <div ref={containerRef} className="flex flex-col gap-0 pb-12 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center pt-16 overflow-hidden">
        <div className="absolute inset-0 -z-20">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
            <source src="/skinclinic.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-white/40 backdrop-blur-[1px]" />
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
        </div>

        <div className="container mx-auto px-4 z-10">
          <div className="max-w-3xl hero-text space-y-6 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-bold text-xs md:text-sm border border-primary/20 shadow-sm backdrop-blur-md">
              <Sparkles className="h-4 w-4" />
              Expert Skin & Hair Care in Angamaly
            </div>
            <h1 className="text-4xl md:text-7xl lg:text-8xl font-headline font-bold text-foreground leading-[1.05] tracking-tight">
              Reveal Your Skin's <br />
              <span className="text-primary italic">Inner Secret</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto md:mx-0 leading-relaxed font-medium">
              Experience specialized dermatological and hair restoration care. We combine clinical precision with aesthetic artistry.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
              <Button asChild size="lg" className="bg-primary text-primary-foreground font-headline hover:bg-primary/90 text-lg px-8 py-6 rounded-2xl shadow-xl transition-all hover:-translate-y-1">
                <Link href="/booking">Book Consultation</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-white/80 backdrop-blur-sm border-primary/30 text-primary hover:bg-primary/5 text-lg px-8 py-6 rounded-2xl">
                <Link href="/services">View Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-y border-primary/5">
         <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
               {[
                  { label: "Years Experience", value: 15, suffix: "+", icon: <Award className="h-6 w-6" /> },
                  { label: "Patients Treated", value: 50, suffix: "k+", icon: <Zap className="h-6 w-6" /> },
                  { label: "Success Rate", value: 99, suffix: "%", icon: <Heart className="h-6 w-6" /> },
                  { label: "Expert Awards", value: 10, suffix: "+", icon: <Star className="h-6 w-6" /> }
               ].map((stat, i) => (
                  <div key={i} className="text-center space-y-2 reveal-item">
                     <div className="h-12 w-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-2">
                        {stat.icon}
                     </div>
                     <p className="text-4xl font-headline font-bold text-primary">
                        <span className="stat-number">{stat.value}</span>{stat.suffix}
                     </p>
                     <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* Editorial Section */}
      <section className="bg-secondary/20 py-16 overflow-hidden relative border-b border-primary/5">
        <div className="container mx-auto px-4 text-center space-y-10 z-10">
          <div className="space-y-4 reveal-item">
            <p className="text-primary font-bold tracking-[0.3em] uppercase text-[10px]">A New Approach</p>
            <h2 className="text-5xl md:text-8xl font-headline font-bold text-foreground leading-tight">
              Personalized <br />
              <span className="italic font-normal text-primary underline decoration-primary/20 underline-offset-8">skincare</span>
            </h2>
          </div>
          <div className="relative mx-auto max-w-xs md:max-w-lg reveal-item pt-6">
            <div className="relative aspect-[4/5] rounded-[8rem] md:rounded-[18rem] overflow-hidden bg-white border-[12px] md:border-[16px] border-white shadow-2xl floating-img">
              {treatmentWomanImage && (
                <Image src={treatmentWomanImage.imageUrl} alt={treatmentWomanImage.description} fill className="object-cover" />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-16 bg-white border-t border-primary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center reveal-item">
             <div className="relative">
                <div className="absolute -inset-4 bg-primary/10 rounded-[3rem] rotate-3 -z-10" />
                <div className="relative w-full aspect-[3/2] rounded-[3rem] md:rounded-[4rem] overflow-hidden bg-secondary/30 shadow-2xl border-4 md:border-8 border-white">
                  {whyUsImage && (
                    <Image src={whyUsImage.imageUrl} alt="Technology" fill className="object-cover" />
                  )}
                </div>
             </div>
             <div className="space-y-6">
                <h3 className="text-3xl md:text-5xl font-headline font-bold text-foreground leading-tight">World-Class <br /> Skin & Hair Tech</h3>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-medium">
                  We leverage FDA-approved lasers and advanced scalp assessment systems to deliver precision outcomes. No guesswork, just science.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                   {["FDA Approved", "Gold Standard Lasers", "PRP Hair Restoration", "Evidence Based"].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 font-bold text-foreground text-base">
                         <CheckCircle2 className="h-5 w-5 text-primary" /> {item}
                      </li>
                   ))}
                </ul>
             </div>
          </div>
        </div>
      </section>

      {/* Dr. Veena Introduction */}
      <section className="py-16 bg-white overflow-hidden border-b border-primary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center reveal-item">
            <div className="space-y-6 md:order-1 order-2">
              <p className="text-primary font-bold tracking-[0.3em] uppercase text-[10px]">Meet Your Specialist</p>
              <h2 className="text-4xl md:text-6xl font-headline font-bold text-foreground">Dr. Veena</h2>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-medium">
                With 15+ years in clinical and cosmetic dermatology, Dr. Veena combines expertise with empathy. Her personalized protocols for acne and hair restoration are trusted across Kerala.
              </p>
              <div className="pt-4">
                <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary/5 rounded-xl px-8 py-6 text-lg transition-all hover:translate-x-1">
                  <Link href="/doctors" className="flex items-center gap-2">View Profile <ArrowRight className="h-4 w-4" /></Link>
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/5] rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-2xl border-4 md:border-8 border-white transform md:rotate-2 md:order-2 order-1">
              {doctorVeenaImage && (
                <Image src={doctorVeenaImage.imageUrl} alt="Dr. Veena" fill className="object-cover" />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-secondary/10 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-6 reveal-item lg:sticky lg:top-32">
              <p className="text-primary font-bold tracking-[0.3em] text-[10px] uppercase">Success Stories</p>
              <h2 className="text-4xl md:text-6xl font-headline font-bold text-foreground leading-[1] tracking-tight">Real Skin <br /><span className="italic font-normal text-primary">Success Stories</span></h2>
              <p className="text-lg text-muted-foreground font-medium">Transformative journeys from our valued patients.</p>
            </div>
            <div className="lg:col-span-8 reveal-item">
              <Carousel className="w-full" opts={{ loop: true }}>
                <CarouselContent>
                  {testimonials.map((t, idx) => (
                    <CarouselItem key={idx}>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white/50 backdrop-blur-sm p-8 md:p-12 rounded-[2.5rem] md:rounded-[4rem] border border-white shadow-xl">
                        <div className="space-y-6 order-2 md:order-1">
                          <Quote className="h-10 w-10 text-primary/10" />
                          <p className="text-lg md:text-2xl text-foreground italic font-medium">"{t.quote}"</p>
                          <div className="flex items-center gap-4 pt-4 border-t border-primary/10">
                            <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-xl">{t.initials}</div>
                            <div>
                              <p className="font-bold">{t.name}</p>
                              <p className="text-[10px] font-bold text-muted-foreground uppercase">{t.role}</p>
                            </div>
                          </div>
                        </div>
                        <div className="relative order-1 md:order-2 aspect-[4/5] rounded-[2rem] overflow-hidden border-4 border-white shadow-lg">
                          <Image src={t.image?.imageUrl || "https://picsum.photos/seed/testimonial/600/800"} alt={t.name} fill className="object-cover" />
                        </div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <div className="flex justify-end gap-3 mt-6">
                  <CarouselPrevious className="static translate-y-0 h-12 w-12 rounded-full border-2 border-primary/20" />
                  <CarouselNext className="static translate-y-0 h-12 w-12 rounded-full border-2 border-primary/20" />
                </div>
              </Carousel>
            </div>
          </div>
        </div>
      </section>

      {/* Latest from Blog */}
      <section className="py-16 bg-white border-t border-primary/5">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 reveal-item gap-6">
            <div className="space-y-4">
              <p className="text-primary font-bold tracking-[0.3em] uppercase text-[10px]">Education & Insights</p>
              <h2 className="text-4xl md:text-6xl font-headline font-bold text-foreground">The Skin Journal</h2>
            </div>
            <Button asChild variant="link" className="text-primary font-bold text-lg group p-0">
              <Link href="/blog" className="flex items-center gap-2">View All Articles <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" /></Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 reveal-item">
            {[
              { title: "Science of Sun Protection", slug: "science-of-sun-protection", image: PlaceHolderImages.find(img => img.id === "blog-sun-protection")?.imageUrl },
              { title: "Combatting Hair Loss", slug: "combatting-hair-loss", image: PlaceHolderImages.find(img => img.id === "blog-hair-loss")?.imageUrl },
              { title: "Adult Acne Explained", slug: "adult-acne-causes-treatments", image: PlaceHolderImages.find(img => img.id === "blog-acne-adult")?.imageUrl }
            ].map((p, idx) => (
              <Link key={idx} href={`/blog/${p.slug}`} className="group space-y-4 block">
                <div className="relative aspect-video rounded-2xl overflow-hidden border-2 border-primary/5">
                  <Image src={p.image || "https://picsum.photos/seed/blog/800/450"} alt={p.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors" />
                </div>
                <h4 className="text-xl font-headline font-bold text-foreground group-hover:text-primary transition-colors">{p.title}</h4>
                <p className="text-sm text-primary font-bold flex items-center gap-2">Read Article <BookOpen className="h-3 w-3" /></p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container mx-auto px-4 py-16 reveal-item">
        <div className="bg-primary rounded-[3rem] md:rounded-[5rem] p-8 md:p-20 text-center space-y-8 text-primary-foreground shadow-3xl relative overflow-hidden group">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
             <svg width="100%" height="100%"><pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1"/></pattern><rect width="100%" height="100%" fill="url(#grid)" /></svg>
          </div>
          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl md:text-7xl lg:text-8xl font-headline font-bold leading-[1.1] tracking-tighter">
              Ready to reveal your <br className="hidden md:block" /> <span className="italic">skin's secret?</span>
            </h2>
            <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto font-medium">Join thousands of happy patients. Book your consultation today and start your journey towards healthy, radiant skin.</p>
            <div className="pt-4">
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/95 rounded-2xl px-8 md:px-12 py-6 md:py-8 text-lg md:text-2xl font-headline shadow-2xl transition-all hover:scale-105">
                <Link href="/booking" className="flex items-center gap-3">Book Your Appointment <ArrowRight className="h-6 w-6" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
