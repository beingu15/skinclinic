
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

      gsap.from(".hero-visual", {
        scale: 0.9,
        opacity: 0,
        duration: 1.2,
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
      {/* Enhanced Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 bg-white">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="hero-text space-y-8 z-10 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-bold text-sm">
              <Sparkles className="h-4 w-4" />
              Advanced Dermatological Care in Angamaly
            </div>
            <h1 className="text-5xl md:text-7xl font-headline font-bold text-foreground leading-[1.1]">
              Reveal Your Skin's <br />
              <span className="text-primary italic">Inner Secret</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              Experience world-class dermatological care by Dr. Veena Gopinath. We combine advanced science with a gentle touch to bring out your natural glow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Button asChild size="lg" className="bg-primary text-primary-foreground font-headline hover:bg-primary/90 text-lg px-8 py-7 rounded-xl shadow-lg hover:shadow-primary/20 transition-all">
                <Link href="/booking">Book Your Session</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/5 text-lg px-8 py-7 rounded-xl">
                <Link href="/services">Our Treatments</Link>
              </Button>
            </div>
          </div>
          <div className="hero-visual relative aspect-square lg:aspect-auto lg:h-[600px] w-full reveal-item">
             <div className="absolute inset-0 bg-primary/5 rounded-[4rem] rotate-3 -z-10" />
             <div className="relative h-full w-full rounded-[4rem] overflow-hidden border-[12px] border-white shadow-2xl shadow-primary/10">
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
             </div>
             {/* Floating Badge */}
             <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl border border-primary/10 hidden md:block animate-bounce">
                <div className="flex items-center gap-3">
                   <div className="h-12 w-12 bg-primary rounded-2xl flex items-center justify-center text-white">
                      <Users className="h-6 w-6" />
                   </div>
                   <div>
                      <p className="text-2xl font-bold text-foreground">15k+</p>
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Happy Patients</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Interactive Quick Stats */}
      <section className="py-16 bg-white border-y border-primary/5">
         <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
               {[
                  { label: "Years Experience", value: 15, suffix: "+", icon: <Award /> },
                  { label: "Treatments Done", value: 50, suffix: "k+", icon: <Zap /> },
                  { label: "Patient Satisfaction", value: 99, suffix: "%", icon: <Heart /> },
                  { label: "Expert Awards", value: 10, suffix: "+", icon: <Star /> }
               ].map((stat, i) => (
                  <div key={i} className="text-center space-y-2 reveal-item">
                     <div className="h-12 w-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                        {stat.icon}
                     </div>
                     <p className="text-4xl font-headline font-bold text-primary">
                        <span className="stat-number">{stat.value}</span>{stat.suffix}
                     </p>
                     <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* About Us - Editorial Layout */}
      <section className="bg-secondary/20 py-24 overflow-hidden">
        <div className="container mx-auto px-4 text-center space-y-12">
          <div className="space-y-4 reveal-item">
            <p className="text-primary font-bold tracking-[0.2em] uppercase text-sm">More About Us</p>
            <h2 className="text-5xl md:text-7xl font-headline font-bold text-foreground leading-tight">
              Dr. Veena's <br />
              <span className="italic font-normal text-primary underline decoration-primary/20 underline-offset-8">treatments</span>
            </h2>
          </div>

          <div className="relative mx-auto max-w-lg reveal-item">
            <div className="relative aspect-square md:aspect-[4/5] rounded-[10rem] md:rounded-[15rem] overflow-hidden bg-secondary/30 border-[12px] border-white shadow-2xl shadow-primary/10 floating-img">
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
            <div className="absolute -bottom-10 -right-10 md:-right-20 w-44 h-44 md:w-64 md:h-64 select-none opacity-90 pointer-events-none">
              <svg viewBox="0 0 200 200" className="w-full h-full animate-[spin_20s_linear_infinite]">
                <path
                  id="circlePath1"
                  d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
                  className="fill-none"
                />
                <text className="text-[16px] font-bold fill-primary tracking-[0.2em] uppercase">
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
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center reveal-item">
               <div className="relative">
                  <div className="absolute -inset-4 bg-primary/10 rounded-[3rem] rotate-2 -z-10" />
                  <div className="relative w-full aspect-video md:aspect-[21/9] rounded-[3rem] overflow-hidden bg-secondary/30 shadow-xl border-4 border-white">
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
               <div className="space-y-6">
                  <h3 className="text-4xl font-headline font-bold text-foreground">World-Class Technology</h3>
                  <p className="text-xl text-muted-foreground leading-relaxed">
                    Where Advanced Skin Science Comes Alive, we invest only in Technologies that are globally trusted, FDA-cleared, and clinically validated.
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                     {["FDA Approved", "Gold Standard Lasers", "Minimal Downtime", "Evidence Based"].map((item, i) => (
                        <li key={i} className="flex items-center gap-3 font-bold text-foreground">
                           <CheckCircle2 className="h-5 w-5 text-primary" /> {item}
                        </li>
                     ))}
                  </ul>
               </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center reveal-item lg:flex-row-reverse">
               <div className="space-y-6 lg:order-2">
                  <h3 className="text-4xl font-headline font-bold text-foreground">Why Dr. Veena's Skin Clinic</h3>
                  <p className="text-xl text-muted-foreground leading-relaxed">
                    We believe that every skin type is unique, and so we offer personalized Skin, Hair and Laser treatments tailored to your individual needs.
                  </p>
                  <Link href="/doctors" className="inline-flex items-center gap-3 text-primary font-bold hover:gap-4 transition-all group text-lg">
                    More About Our Philosophy <ArrowRight className="h-6 w-6" />
                  </Link>
               </div>
               <div className="lg:order-1 relative aspect-square md:aspect-video rounded-[3rem] overflow-hidden shadow-xl border-4 border-white">
                  <Image src="https://picsum.photos/seed/clinic-tech/800/600" alt="Tech" fill className="object-cover" />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-24 bg-secondary/10 overflow-hidden">
        <div className="container mx-auto px-4">
          <Carousel className="w-full" opts={{ loop: true }}>
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index}>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-10 reveal-item">
                      <div className="space-y-4">
                        <p className="text-primary font-bold tracking-tight text-lg uppercase">Testimonials</p>
                        <h2 className="text-5xl md:text-7xl font-headline font-bold text-foreground leading-tight">
                          Stories of our <br />
                          <span className="italic font-normal text-primary">clients</span>
                        </h2>
                      </div>
                      
                      <div className="relative">
                         <Quote className="h-20 w-20 text-primary/10 absolute -top-10 -left-10" />
                         <div className="space-y-8">
                            <p className="text-2xl md:text-3xl text-foreground leading-relaxed font-body italic">
                              "{testimonial.quote}"
                            </p>
                            <div className="flex items-center gap-5 pt-6 border-t border-primary/10">
                               <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xl shadow-lg">
                                 {testimonial.initials}
                               </div>
                               <div>
                                  <p className="text-2xl font-bold text-foreground">{testimonial.name}</p>
                                  <p className="text-sm text-muted-foreground uppercase tracking-[0.2em] font-medium">{testimonial.role}</p>
                               </div>
                            </div>
                         </div>
                      </div>

                      <div className="flex items-center gap-6 pt-4">
                         <div className="flex gap-3">
                            <CarouselPrevious className="static translate-y-0 h-14 w-14 rounded-full border-primary/20 hover:bg-primary/10 text-primary" />
                            <CarouselNext className="static translate-y-0 h-14 w-14 rounded-full border-primary/20 hover:bg-primary/10 text-primary" />
                         </div>
                         <Link href="/gallery" className="text-lg font-bold text-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                            View Transformations <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                         </Link>
                      </div>
                    </div>

                    <div className="relative reveal-item">
                       <div className="absolute -top-8 -right-8 w-full h-full bg-primary/5 rounded-[4rem] -rotate-3 -z-10" />
                       <div className="relative aspect-[4/5] rounded-[4rem] overflow-hidden border-[12px] border-white shadow-2xl">
                          {testimonial.image && (
                            <Image 
                              src={testimonial.image.imageUrl} 
                              alt={testimonial.image.description} 
                              fill 
                              className="object-cover"
                              data-ai-hint={testimonial.image.imageHint}
                            />
                          )}
                          <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-md p-6 rounded-3xl border border-primary/10 shadow-xl">
                             <div className="flex gap-1 text-accent mb-2">
                                {[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 fill-current" />)}
                             </div>
                             <p className="text-sm font-bold text-foreground">"{testimonial.overlayText}"</p>
                             <p className="mt-2 text-xs font-bold text-primary uppercase tracking-wider">— {testimonial.overlayAuthor}</p>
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
      <section className="bg-white py-24">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl reveal-item">
            {doctorImage && (
              <Image
                src={doctorImage.imageUrl}
                alt={doctorImage.description}
                fill
                className="object-cover"
                data-ai-hint={doctorImage.imageHint}
              />
            )}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-8 rounded-[2.5rem] shadow-xl border border-primary/5">
              <p className="font-headline font-bold text-3xl text-primary">Dr. Veena Gopinath</p>
              <p className="text-lg text-muted-foreground font-bold">MD, Dermatology & Aesthetic Medicine</p>
            </div>
          </div>
          <div className="space-y-8 reveal-item">
            <h2 className="text-5xl md:text-6xl font-headline font-bold text-foreground leading-tight">Expert Care for Every <br /><span className="text-primary italic">Skin Story</span></h2>
            <p className="text-xl text-muted-foreground leading-relaxed font-medium">
              Dr. Veena Gopinath is a renowned dermatologist with over 15 years of experience. Her approach blends medical precision with aesthetic artistry, ensuring your health and beauty go hand in hand.
            </p>
            <ul className="space-y-6">
              {[
                "Gold Medalist in Dermatology",
                "Advanced Training in Global Laser Tech",
                "Personalized Patient-Centric Approach",
                "State-of-the-Art Clinical Facilities"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-4 text-xl font-bold text-foreground">
                  <div className="h-10 w-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                     <CheckCircle2 className="h-6 w-6" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <Button asChild size="lg" className="mt-4 bg-primary text-primary-foreground font-headline text-lg px-10 py-8 rounded-2xl shadow-lg hover:shadow-primary/30">
              <Link href="/doctors">Read Full Profile</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Engaging Call to Action */}
      <section className="container mx-auto px-4 mb-24 reveal-item">
        <div className="bg-primary rounded-[4rem] p-12 md:p-20 text-center space-y-8 text-primary-foreground shadow-2xl relative overflow-hidden group">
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
          <div className="relative z-10 space-y-6">
            <h2 className="text-5xl md:text-7xl font-headline font-bold leading-tight">
              Ready to reveal your <br /> skin's secret?
            </h2>
            <p className="text-xl md:text-2xl opacity-90 max-w-2xl mx-auto font-medium">
              Join thousands of happy patients. Book your consultation today and start your journey towards healthy, radiant skin.
            </p>
            <div className="pt-8">
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 rounded-2xl px-12 py-9 text-2xl font-headline shadow-2xl transition-transform hover:scale-105 active:scale-95">
                <Link href="/booking">Book Your Appointment</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
