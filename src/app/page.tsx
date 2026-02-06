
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
      {/* Hero Section with Video Background */}
      <section className="relative min-h-[85vh] flex items-center pt-16 overflow-hidden">
        <div className="absolute inset-0 -z-20">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-woman-applying-cream-to-her-face-in-front-of-a-1215-large.mp4" type="video/mp4" />
          </video>
          {/* Overlay Layers */}
          <div className="absolute inset-0 bg-white/40 backdrop-blur-[1px]" />
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
        </div>

        <div className="container mx-auto px-4 z-10">
          <div className="max-w-3xl hero-text space-y-6 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-bold text-xs md:text-sm border border-primary/20 shadow-sm backdrop-blur-md">
              <Sparkles className="h-4 w-4" />
              Advanced Dermatological Care in Angamaly
            </div>
            <h1 className="text-4xl md:text-7xl lg:text-8xl font-headline font-bold text-foreground leading-[1.05] tracking-tight">
              Reveal Your Skin's <br />
              <span className="text-primary italic">Inner Secret</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto md:mx-0 leading-relaxed font-medium">
              Experience world-class dermatological care by Dr. Veena Gopinath. We combine advanced science with a gentle touch to bring out your natural glow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
              <Button asChild size="lg" className="bg-primary text-primary-foreground font-headline hover:bg-primary/90 text-lg px-8 py-6 rounded-2xl shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-1">
                <Link href="/booking">Book Your Session</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-white/80 backdrop-blur-sm border-primary/30 text-primary hover:bg-primary/5 text-lg px-8 py-6 rounded-2xl transition-all">
                <Link href="/services">Our Treatments</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-white border-y border-primary/5">
         <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
               {[
                  { label: "Years Experience", value: 15, suffix: "+", icon: <Award className="h-6 w-6" /> },
                  { label: "Treatments Done", value: 50, suffix: "k+", icon: <Zap className="h-6 w-6" /> },
                  { label: "Patient Satisfaction", value: 99, suffix: "%", icon: <Heart className="h-6 w-6" /> },
                  { label: "Expert Awards", value: 10, suffix: "+", icon: <Star className="h-6 w-6" /> }
               ].map((stat, i) => (
                  <div key={i} className="text-center space-y-2 reveal-item group">
                     <div className="h-12 w-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-2 transition-transform group-hover:rotate-12 group-hover:scale-110">
                        {stat.icon}
                     </div>
                     <p className="text-4xl md:text-5xl font-headline font-bold text-primary">
                        <span className="stat-number">{stat.value}</span>{stat.suffix}
                     </p>
                     <p className="text-[10px] md:text-xs font-bold text-muted-foreground uppercase tracking-[0.2em]">{stat.label}</p>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* Editorial Section - More About Us */}
      <section className="bg-secondary/20 py-12 md:py-16 overflow-hidden relative border-b border-primary/5">
        <div className="container mx-auto px-4 text-center space-y-10 relative z-10">
          <div className="space-y-4 reveal-item">
            <p className="text-primary font-bold tracking-[0.3em] uppercase text-[10px] md:text-xs">A New Approach</p>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-headline font-bold text-foreground leading-tight">
              Personalized <br />
              <span className="italic font-normal text-primary underline decoration-primary/20 underline-offset-8">skincare</span>
            </h2>
          </div>

          <div className="relative mx-auto max-w-xs md:max-w-lg reveal-item pt-6">
            <div className="relative aspect-square md:aspect-[4/5] rounded-[8rem] md:rounded-[18rem] overflow-hidden bg-white border-[12px] md:border-[16px] border-white shadow-2xl shadow-primary/10 floating-img">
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
            <div className="absolute -bottom-10 -right-8 md:-right-24 w-40 h-40 md:w-80 md:h-80 select-none opacity-90 pointer-events-none">
              <svg viewBox="0 0 200 200" className="w-full h-full animate-[spin_30s_linear_infinite]">
                <path id="circlePath1" d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0" className="fill-none" />
                <text className="text-[12px] md:text-[14px] font-bold fill-primary tracking-[0.25em] uppercase">
                  <textPath href="#circlePath1" startOffset="0%">* Skin clinic * Skin clinic * Skin clinic * Skin clinic</textPath>
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-12 md:py-16 bg-white border-t border-primary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center reveal-item">
             <div className="relative">
                <div className="absolute -inset-4 bg-primary/10 rounded-[3rem] rotate-3 -z-10" />
                <div className="relative w-full aspect-video md:aspect-[3/2] rounded-[3rem] md:rounded-[4rem] overflow-hidden bg-secondary/30 shadow-2xl border-4 md:border-8 border-white">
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
             <div className="space-y-6 md:space-y-8">
                <h3 className="text-3xl md:text-5xl font-headline font-bold text-foreground">World-Class Technology</h3>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-medium">
                  We invest only in technologies that are globally trusted, FDA-cleared, and clinically validated. Our clinic is equipped with state-of-the-art laser and skin assessment systems.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 pt-2">
                   {["FDA Approved", "Gold Standard Lasers", "Minimal Downtime", "Evidence Based"].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 md:gap-3 font-bold text-foreground text-base md:text-lg">
                         <CheckCircle2 className="h-5 w-5 md:h-6 md:w-6 text-primary" /> {item}
                      </li>
                   ))}
                </ul>
             </div>
          </div>
        </div>
      </section>

      {/* Dr. Veena Introduction Section - Positioned after Technology as requested */}
      <section className="py-12 md:py-16 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center reveal-item">
            <div className="space-y-6 md:order-1 order-2">
              <p className="text-primary font-bold tracking-[0.3em] uppercase text-[10px] md:text-xs">Meet Your Specialist</p>
              <h2 className="text-4xl md:text-6xl font-headline font-bold text-foreground leading-tight">
                Dr. Veena Gopinath
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-medium">
                With over 15 years of experience in clinical and cosmetic dermatology, Dr. Veena brings a wealth of expertise and a personalized touch to every patient's journey. Her commitment to scientific excellence and patient comfort has made her one of Angamaly's most trusted skin experts.
              </p>
              <div className="pt-4">
                <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary/5 rounded-xl px-8 py-6 text-lg transition-all hover:translate-x-1">
                  <Link href="/doctors" className="flex items-center gap-2">
                    View Full Profile <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative aspect-square md:aspect-[4/5] rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-2xl border-4 md:border-8 border-white transform md:rotate-2 md:order-2 order-1">
              {doctorVeenaImage && (
                <Image
                  src={doctorVeenaImage.imageUrl}
                  alt={doctorVeenaImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={doctorVeenaImage.imageHint}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel Section */}
      <section className="py-12 md:py-16 bg-secondary/10 overflow-hidden relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Fixed Header Column */}
            <div className="lg:col-span-4 space-y-4 md:space-y-6 lg:sticky lg:top-32 reveal-item">
              <div className="space-y-2 md:space-y-4">
                <p className="text-primary font-bold tracking-[0.3em] text-[10px] md:text-xs uppercase">Patient Testimonials</p>
                <h2 className="text-4xl md:text-6xl lg:text-8xl font-headline font-bold text-foreground leading-[1] tracking-tight">
                  Real Skin <br />
                  <span className="italic font-normal text-primary">Success Stories</span>
                </h2>
              </div>
              <p className="text-base md:text-lg text-muted-foreground max-w-sm font-medium">
                Hear from our valued patients about their transformative journeys at Dr. Veena's Skin Clinic.
              </p>
              <div className="flex items-center gap-4 pt-2">
                <div className="h-px w-8 md:w-12 bg-primary/20" />
                <p className="text-[10px] md:text-xs font-bold text-primary uppercase tracking-widest">Swipe to explore</p>
              </div>
            </div>

            {/* Scrollable Carousel Column */}
            <div className="lg:col-span-8 reveal-item">
              <Carousel className="w-full" opts={{ loop: true, align: "start" }}>
                <CarouselContent>
                  {testimonials.map((testimonial, index) => (
                    <CarouselItem key={index} className="md:basis-full lg:basis-full">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center bg-white/50 backdrop-blur-sm p-6 md:p-12 rounded-[2.5rem] md:rounded-[4rem] border border-white shadow-xl">
                        {/* Review Content */}
                        <div className="space-y-6 md:space-y-8 order-2 md:order-1">
                          <Quote className="h-10 w-10 md:h-12 md:w-12 text-primary/10" />
                          <div className="space-y-6">
                            <p className="text-lg md:text-2xl text-foreground leading-relaxed font-body italic font-medium">
                              "{testimonial.quote}"
                            </p>
                            <div className="flex items-center gap-4 md:gap-5 pt-4 md:pt-6 border-t border-primary/10">
                              <div className="h-10 w-10 md:h-14 md:w-14 rounded-xl md:rounded-2xl bg-primary flex items-center justify-center text-white font-bold text-lg md:text-2xl shadow-lg shadow-primary/20 transform rotate-3 shrink-0">
                                {testimonial.initials}
                              </div>
                              <div>
                                <p className="text-lg md:text-xl font-bold text-foreground">{testimonial.name}</p>
                                <p className="text-[8px] md:text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">{testimonial.role}</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Image Column */}
                        <div className="relative order-1 md:order-2 aspect-[4/5] rounded-[2rem] md:rounded-[3rem] overflow-hidden border-4 md:border-8 border-white shadow-lg">
                          {testimonial.image && (
                            <Image 
                              src={testimonial.image.imageUrl} 
                              alt={testimonial.image.description} 
                              fill 
                              className="object-cover"
                            />
                          )}
                          <div className="absolute bottom-3 left-3 right-3 md:bottom-4 md:left-4 md:right-4 bg-white/95 backdrop-blur-xl p-3 md:p-6 rounded-[1.5rem] md:rounded-[2rem] border border-primary/5 shadow-xl">
                             <div className="flex gap-0.5 text-accent mb-1 md:mb-2">
                                {[1,2,3,4,5].map(i => <Star key={i} className="h-3 w-3 md:h-4 md:w-4 fill-current" />)}
                             </div>
                             <p className="text-[10px] md:text-sm font-bold text-foreground italic leading-relaxed">"{testimonial.overlayText}"</p>
                             <p className="mt-1 md:mt-2 text-[7px] md:text-[10px] font-bold text-primary uppercase tracking-[0.2em]">— {testimonial.overlayAuthor}</p>
                          </div>
                        </div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <div className="flex justify-end gap-3 md:gap-4 mt-6 md:mt-8">
                  <CarouselPrevious className="static translate-y-0 h-10 w-10 md:h-14 md:w-14 rounded-full border-2 border-primary/20 text-primary hover:bg-primary/5 transition-all" />
                  <CarouselNext className="static translate-y-0 h-10 w-10 md:h-14 md:w-14 rounded-full border-2 border-primary/20 text-primary hover:bg-primary/5 transition-all" />
                </div>
              </Carousel>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="container mx-auto px-4 my-12 md:my-16 reveal-item">
        <div className="bg-primary rounded-[2rem] md:rounded-[5rem] p-8 md:p-20 text-center space-y-8 text-primary-foreground shadow-3xl relative overflow-hidden group">
          {/* Decorative background elements */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
             <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs><pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1"/></pattern></defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
             </svg>
          </div>
          <div className="absolute -top-16 -left-16 w-48 h-48 md:w-64 md:h-64 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700" />
          <div className="absolute -bottom-16 -right-16 w-48 h-48 md:w-64 md:h-64 bg-accent/20 rounded-full blur-3xl group-hover:bg-accent/30 transition-all duration-700" />

          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl md:text-6xl lg:text-8xl font-headline font-bold leading-[1.1] tracking-tighter">
              Ready to reveal your <br className="hidden md:block" /> <span className="italic">skin's secret?</span>
            </h2>
            <p className="text-base md:text-xl opacity-90 max-w-2xl mx-auto font-medium leading-relaxed">
              Join thousands of happy patients in Angamaly. Book your consultation today and start your journey towards healthy, radiant skin.
            </p>
            <div className="pt-4">
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/95 rounded-xl md:rounded-[2rem] px-6 md:px-12 py-4 md:py-8 text-lg md:text-2xl font-headline shadow-2xl transition-all hover:scale-105 active:scale-95 group">
                <Link href="/booking" className="flex items-center gap-2 md:gap-3">
                  Book Your Appointment
                  <ArrowRight className="h-5 w-5 md:h-7 md:w-7 transition-transform group-hover:translate-x-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
