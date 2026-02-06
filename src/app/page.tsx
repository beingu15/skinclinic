
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Star, Sparkles, Quote } from "lucide-react";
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

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const containerRef = useRef(null);
  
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
      image: PlaceHolderImages.find(img => img.id === "testimonial-2"),
      overlayText: "The medical facials here are truly transformative. The best skin care experience I've had.",
      overlayAuthor: "Anjali, Student"
    },
    {
      quote: "Excellent care and professional service. The technology they use is top-notch and the results are visible from the first session itself. Highly recommended!",
      name: "Priya Nair",
      role: "Software Engineer",
      initials: "PN",
      image: PlaceHolderImages.find(img => img.id === "testimonial-3"),
      overlayText: "Very clean clinic and Dr. Veena explains everything so clearly. I felt very safe during my laser therapy.",
      overlayAuthor: "Karthik, Business Owner"
    }
  ];

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Hero Animations
      gsap.from(".hero-content > *", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
      });

      // Section Reveals
      const sections = gsap.utils.toArray(".reveal-section");
      sections.forEach((section: any) => {
        gsap.from(section, {
          y: 80,
          opacity: 0,
          duration: 1.2,
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        });
      });

      // Special Floating Animation for Images
      gsap.to(".floating-img", {
        y: -20,
        duration: 2,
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
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover brightness-75"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
        </div>
        <div className="container mx-auto px-4">
          <div className="max-w-2xl text-white space-y-6 hero-content">
            <h1 className="text-5xl md:text-6xl font-headline font-bold leading-tight">
              Reveal Your Skin's <span className="text-accent italic">Inner Secret</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 font-medium">
              Experience world-class dermatological care by Dr. Veena Gopinath. We combine advanced science with a gentle touch to bring out your natural glow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button asChild size="lg" className="bg-accent text-accent-foreground font-headline hover:bg-accent/90 text-lg">
                <Link href="/booking">Book Your Session</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 text-lg">
                <Link href="/services">Our Treatments</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* More About Us Section */}
      <section className="bg-secondary/20 py-20 overflow-hidden reveal-section">
        <div className="container mx-auto px-4 text-center">
          <div className="space-y-2 mb-10">
            <p className="text-primary font-bold tracking-tight">More About Us</p>
            <h2 className="text-5xl md:text-6xl font-headline font-bold text-foreground leading-tight">
              Dr. Veena's <br />
              <span className="italic font-normal text-primary">treatments</span>
            </h2>
          </div>

          <div className="relative mx-auto max-w-lg">
            <div className="relative aspect-square md:aspect-[4/5] rounded-[10rem] md:rounded-[15rem] overflow-hidden bg-secondary/30 border-[12px] border-white shadow-xl floating-img">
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

            {/* Rotating Stamp */}
            <div className="absolute -bottom-6 -right-6 md:-right-12 w-40 h-40 md:w-56 md:h-56 select-none opacity-90">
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

      {/* Why Choose Us Section */}
      <section className="py-24 bg-white reveal-section">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto space-y-16">
            <div className="relative">
              <div className="relative w-full aspect-[21/9] rounded-t-[30rem] overflow-hidden bg-secondary/30">
                {whyUsImage && (
                  <Image
                    src={whyUsImage.imageUrl}
                    alt="Why Choose Us"
                    fill
                    className="object-cover"
                    data-ai-hint={whyUsImage.imageHint}
                  />
                )}
                <div className="absolute top-1/2 right-12 -translate-y-1/2 w-32 h-32 md:w-56 md:h-56">
                   <svg viewBox="0 0 200 200" className="w-full h-full animate-[spin_30s_linear_infinite] opacity-40">
                    <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="1" className="text-primary/20" />
                    <path
                      id="circlePathWhy"
                      d="M 100, 100 m -60, 0 a 60,60 0 1,1 120,0 a 60,60 0 1,1 -120,0"
                      className="fill-none"
                    />
                    <text className="text-[14px] font-bold fill-foreground tracking-[0.2em] uppercase">
                      <textPath href="#circlePathWhy" startOffset="0%">
                        * Skin Secret * Skin Secret * Skin Secret *
                      </textPath>
                    </text>
                  </svg>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
              <div className="space-y-6">
                <h3 className="text-4xl font-headline font-bold text-foreground">Why Dr. Veena's Skin Clinic</h3>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  We believe that every skin type is unique, and so we offer personalized Skin, Hair and Laser treatments tailored to your individual needs.
                </p>
              </div>
              <div className="space-y-6">
                <h3 className="text-4xl font-headline font-bold text-foreground">World-Class Technology</h3>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Where Advanced Skin Science Comes Alive, we invest only in Technologies that are globally trusted, FDA-cleared, and clinically validated.
                </p>
                <Link href="/doctors" className="inline-flex items-center gap-3 text-primary font-bold hover:gap-4 transition-all group text-lg">
                  More About Us <ArrowRight className="h-6 w-6" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-secondary/10 overflow-hidden reveal-section">
        <div className="container mx-auto px-4">
          <Carousel className="w-full" opts={{ loop: true }}>
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index}>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div className="space-y-10">
                      <div className="space-y-4">
                        <p className="text-primary font-bold tracking-tight text-lg">Testimonials</p>
                        <h2 className="text-5xl md:text-7xl font-headline font-bold text-foreground leading-tight">
                          Stories of our <br />
                          <span className="italic font-normal text-primary">clients</span>
                        </h2>
                      </div>
                      
                      <div className="relative">
                         <Quote className="h-16 w-16 text-primary/10 absolute -top-8 -left-8" />
                         <div className="space-y-8">
                            <p className="text-2xl md:text-3xl text-foreground/90 leading-relaxed font-body italic">
                              "{testimonial.quote}"
                            </p>
                            <div className="flex items-center gap-5 pt-6 border-t border-primary/10">
                               <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xl">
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
                            View Transformation Gallery <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                         </Link>
                      </div>
                    </div>

                    <div className="relative">
                       <div className="absolute -top-10 -right-10 w-full h-full bg-primary/5 rounded-[5rem] -rotate-3 -z-10" />
                       <div className="relative aspect-[4/5] rounded-[5rem] overflow-hidden border-[12px] border-white shadow-2xl">
                          {testimonial.image && (
                            <Image 
                              src={testimonial.image.imageUrl} 
                              alt={testimonial.image.description} 
                              fill 
                              className="object-cover"
                              data-ai-hint={testimonial.image.imageHint}
                            />
                          )}
                          <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-3xl border border-primary/10 shadow-lg">
                             <div className="flex gap-1 text-accent mb-2">
                                {[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 fill-current" />)}
                             </div>
                             <p className="text-sm font-medium text-foreground">"{testimonial.overlayText}"</p>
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

      {/* About Dr. Veena */}
      <section className="bg-white py-24 reveal-section">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
            {doctorImage && (
              <Image
                src={doctorImage.imageUrl}
                alt={doctorImage.description}
                fill
                className="object-cover"
                data-ai-hint={doctorImage.imageHint}
              />
            )}
            <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-xl">
              <p className="font-headline font-bold text-3xl text-primary">Dr. Veena Gopinath</p>
              <p className="text-lg text-muted-foreground font-medium">MD, Dermatology & Aesthetic Medicine</p>
            </div>
          </div>
          <div className="space-y-8">
            <h2 className="text-5xl font-headline font-bold text-primary leading-tight">Expert Care for Every Skin Story</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Dr. Veena Gopinath is a renowned dermatologist with over 15 years of experience in helping patients achieve healthy, beautiful skin. Her approach blends medical precision with aesthetic artistry.
            </p>
            <ul className="space-y-5">
              {[
                "Gold Medalist in Dermatology",
                "Advanced Training in Laser Procedures",
                "Personalized Patient-Centric Approach",
                "State-of-the-Art Clinical Facilities"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-4 text-xl font-medium text-foreground">
                  <CheckCircle2 className="h-6 w-6 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
            <Button asChild size="lg" className="mt-4 bg-primary text-primary-foreground font-headline text-lg px-8 py-7 rounded-xl">
              <Link href="/doctors">Read Full Profile</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="container mx-auto px-4 mb-24 reveal-section">
        <div className="bg-primary rounded-[3rem] p-16 text-center space-y-8 text-primary-foreground shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 pointer-events-none">
             <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                   <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
                   </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
             </svg>
          </div>
          <h2 className="text-5xl md:text-6xl font-headline font-bold">Ready to reveal your skin's secret?</h2>
          <p className="text-2xl opacity-90 max-w-3xl mx-auto font-medium">
            Book a consultation today and start your journey towards healthy, radiant skin with Dr. Veena Gopinath.
          </p>
          <div className="pt-6 relative z-10">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 rounded-full px-12 py-8 text-xl font-headline shadow-xl">
              <Link href="/booking">Book Your Appointment</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
