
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
  Users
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

      // Stats Counting Effect (Simplified)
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
          stagger: 0.2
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
      {/* Enhanced Hero Section with Background Image */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Full-width Background Image */}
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
          {/* Gradients to blend with content and brand */}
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

            {/* Floating Quick Feature */}
            <div className="flex items-center gap-6 pt-12 justify-center md:justify-start">
               <div className="flex -space-x-4">
                  {[1,2,3].map(i => (
                    <div key={i} className="h-12 w-12 rounded-full border-4 border-white overflow-hidden shadow-md">
                       <Image 
                        src={`https://picsum.photos/seed/${i+10}/100/100`} 
                        alt="Patient" 
                        width={100} 
                        height={100} 
                        className="object-cover" 
                        data-ai-hint="person portrait"
                       />
                    </div>
                  ))}
               </div>
               <div className="text-left">
                  <div className="flex items-center gap-1 text-accent">
                     {[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 fill-current" />)}
                  </div>
                  <p className="text-sm font-bold text-foreground">15,000+ Happy Patients</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Quick Stats */}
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

      {/* About Us - Editorial Layout */}
      <section className="bg-secondary/20 py-24 overflow-hidden relative">
        <div className="container mx-auto px-4 text-center space-y-12 relative z-10">
          <div className="space-y-4 reveal-item">
            <p className="text-primary font-bold tracking-[0.3em] uppercase text-xs">More About Us</p>
            <h2 className="text-6xl md:text-8xl font-headline font-bold text-foreground leading-tight">
              Dr. Veena's <br />
              <span className="italic font-normal text-primary underline decoration-primary/20 underline-offset-8">treatments</span>
            </h2>
          </div>

          <div className="relative mx-auto max-w-lg reveal-item pt-10">
            <div className="relative aspect-square md:aspect-[4/5] rounded-[12rem] md:rounded-[18rem] overflow-hidden bg-secondary/30 border-[16px] border-white shadow-2xl shadow-primary/10 floating-img">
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

            {/* Signature Rotating Stamp */}
            <div className="absolute -bottom-16 -right-12 md:-right-24 w-56 h-56 md:w-80 md:h-80 select-none opacity-90 pointer-events-none">
              <svg viewBox="0 0 200 200" className="w-full h-full animate-[spin_30s_linear_infinite]">
                <path
                  id="circlePath1"
                  d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
                  className="fill-none"
                />
                <text className="text-[14px] font-bold fill-primary tracking-[0.25em] uppercase">
                  <textPath href="#circlePath1" startOffset="0%">
                    * Skin Secret * Skin Secret * Skin Secret * Skin Secret
                  </textPath>
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy & Technology */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-32">
            {/* World Class Tech */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center reveal-item">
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
                    Where Advanced Skin Science Comes Alive, we invest only in Technologies that are globally trusted, FDA-cleared, and clinically validated.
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

            {/* Philosophy */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center reveal-item">
               <div className="space-y-8 lg:order-2">
                  <h3 className="text-5xl font-headline font-bold text-foreground">Our Unique Approach</h3>
                  <p className="text-xl text-muted-foreground leading-relaxed font-medium">
                    We believe that every skin type is unique, and so we offer personalized Skin, Hair and Laser treatments tailored to your individual needs.
                  </p>
                  <Button asChild variant="link" className="text-xl text-primary font-bold p-0 h-auto hover:translate-x-2 transition-transform">
                    <Link href="/doctors" className="flex items-center gap-3">
                      More About Our Philosophy <ArrowRight className="h-6 w-6" />
                    </Link>
                  </Button>
               </div>
               <div className="lg:order-1 relative aspect-video md:aspect-[3/2] rounded-[4rem] overflow-hidden shadow-2xl border-8 border-white">
                  <Image src="https://picsum.photos/seed/clinic-tech/800/600" alt="Technology in clinic" fill className="object-cover" data-ai-hint="dermatology clinic laser" />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-32 bg-secondary/10 overflow-hidden relative">
        <div className="container mx-auto px-4">
          <Carousel className="w-full" opts={{ loop: true }}>
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index}>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center px-4">
                    <div className="space-y-12 reveal-item">
                      <div className="space-y-4">
                        <p className="text-primary font-bold tracking-[0.3em] text-xs uppercase">Patient Stories</p>
                        <h2 className="text-6xl md:text-8xl font-headline font-bold text-foreground leading-[0.9] tracking-tight">
                          Stories of our <br />
                          <span className="italic font-normal text-primary">clients</span>
                        </h2>
                      </div>
                      
                      <div className="relative">
                         <Quote className="h-32 w-32 text-primary/10 absolute -top-16 -left-16" />
                         <div className="space-y-10 relative z-10">
                            <p className="text-3xl md:text-4xl text-foreground leading-relaxed font-body italic font-medium">
                              "{testimonial.quote}"
                            </p>
                            <div className="flex items-center gap-6 pt-10 border-t border-primary/20">
                               <div className="h-20 w-20 rounded-2xl bg-primary flex items-center justify-center text-white font-bold text-3xl shadow-xl shadow-primary/20 transform rotate-3">
                                 {testimonial.initials}
                               </div>
                               <div>
                                  <p className="text-3xl font-bold text-foreground">{testimonial.name}</p>
                                  <p className="text-sm text-muted-foreground uppercase tracking-[0.3em] font-bold">{testimonial.role}</p>
                               </div>
                            </div>
                         </div>
                      </div>

                      <div className="flex items-center gap-10 pt-8">
                         <div className="flex gap-4">
                            <CarouselPrevious className="static translate-y-0 h-16 w-16 rounded-full border-primary/30 hover:bg-primary/10 text-primary border-2" />
                            <CarouselNext className="static translate-y-0 h-16 w-16 rounded-full border-primary/30 hover:bg-primary/10 text-primary border-2" />
                         </div>
                         <Button asChild variant="ghost" className="text-xl font-bold text-foreground hover:text-primary transition-colors flex items-center gap-3 p-0">
                            <Link href="/gallery">View Transformations <ArrowRight className="h-6 w-6" /></Link>
                         </Button>
                      </div>
                    </div>

                    <div className="relative reveal-item">
                       <div className="absolute -top-12 -right-12 w-full h-full bg-primary/5 rounded-[5rem] -rotate-6 -z-10" />
                       <div className="relative aspect-[4/5] rounded-[5rem] overflow-hidden border-[16px] border-white shadow-2xl">
                          {testimonial.image && (
                            <Image 
                              src={testimonial.image.imageUrl} 
                              alt={testimonial.image.description} 
                              fill 
                              className="object-cover"
                              data-ai-hint={testimonial.image.imageHint}
                            />
                          )}
                          <div className="absolute bottom-10 left-10 right-10 bg-white/95 backdrop-blur-xl p-8 rounded-[3rem] border border-primary/10 shadow-2xl">
                             <div className="flex gap-1 text-accent mb-4">
                                {[1,2,3,4,5].map(i => <Star key={i} className="h-5 w-5 fill-current" />)}
                             </div>
                             <p className="text-lg font-bold text-foreground italic leading-relaxed">"{testimonial.overlayText}"</p>
                             <p className="mt-4 text-xs font-bold text-primary uppercase tracking-[0.2em]">— {testimonial.overlayAuthor}</p>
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

      {/* Expert Profile */}
      <section className="bg-white py-32">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative aspect-[4/5] rounded-[5rem] overflow-hidden shadow-2xl reveal-item">
            {doctorImage && (
              <Image
                src={doctorImage.imageUrl}
                alt={doctorImage.description}
                fill
                className="object-cover"
                data-ai-hint={doctorImage.imageHint}
              />
            )}
            <div className="absolute bottom-10 left-10 right-10 bg-white/95 backdrop-blur-xl p-10 rounded-[3.5rem] shadow-2xl border border-primary/5">
              <p className="font-headline font-bold text-4xl text-primary">Dr. Veena Gopinath</p>
              <p className="text-xl text-muted-foreground font-bold mt-2">MD, Dermatology & Aesthetic Medicine</p>
            </div>
          </div>
          <div className="space-y-10 reveal-item">
            <h2 className="text-6xl md:text-8xl font-headline font-bold text-foreground leading-[1] tracking-tight">Expert Care for Every <br /><span className="text-primary italic">Skin Story</span></h2>
            <p className="text-2xl text-muted-foreground leading-relaxed font-medium">
              Dr. Veena Gopinath is a renowned dermatologist with over 15 years of experience. Her approach blends medical precision with aesthetic artistry.
            </p>
            <ul className="space-y-8">
              {[
                "Gold Medalist in Dermatology",
                "Advanced Training in Global Laser Tech",
                "Personalized Patient-Centric Approach",
                "State-of-the-Art Clinical Facilities"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-6 text-2xl font-bold text-foreground">
                  <div className="h-12 w-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shadow-sm transform group-hover:scale-110 transition-transform">
                     <CheckCircle2 className="h-7 w-7" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <Button asChild size="lg" className="mt-6 bg-primary text-primary-foreground font-headline text-xl px-12 py-9 rounded-2xl shadow-2xl hover:shadow-primary/40 transition-all hover:-translate-y-1">
              <Link href="/doctors">Read Full Profile</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Engaging Call to Action */}
      <section className="container mx-auto px-4 mb-32 reveal-item">
        <div className="bg-primary rounded-[5rem] p-16 md:p-32 text-center space-y-10 text-primary-foreground shadow-3xl relative overflow-hidden group">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
             <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                   <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                      <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1"/>
                   </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
             </svg>
          </div>
          <div className="relative z-10 space-y-8">
            <h2 className="text-6xl md:text-9xl font-headline font-bold leading-none tracking-tighter">
              Ready to reveal your <br /> skin's secret?
            </h2>
            <p className="text-2xl md:text-3xl opacity-90 max-w-3xl mx-auto font-medium leading-relaxed">
              Join thousands of happy patients in Angamaly. Book your consultation today and start your journey towards healthy, radiant skin.
            </p>
            <div className="pt-10">
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/95 rounded-[2.5rem] px-16 py-10 text-3xl font-headline shadow-3xl transition-all hover:scale-105 active:scale-95">
                <Link href="/booking">Book Your Appointment</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
