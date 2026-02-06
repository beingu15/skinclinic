
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Star, ShieldCheck, Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-clinic");
  const treatmentWomanImage = PlaceHolderImages.find(img => img.id === "about-treatment-woman");
  const doctorImage = PlaceHolderImages.find(img => img.id === "doctor-veena");
  const whyUsImage = PlaceHolderImages.find(img => img.id === "service-facial");

  const quickServices = [
    { title: "Advanced Facials", icon: <Sparkles className="h-6 w-6" />, desc: "Rejuvenating treatments tailored to your skin type." },
    { title: "Laser Therapy", icon: <ShieldCheck className="h-6 w-6" />, desc: "Safe and effective laser solutions for hair and scars." },
    { title: "Acne Solutions", icon: <Heart className="h-6 w-6" />, desc: "Personalized medical protocols for clear, healthy skin." }
  ];

  return (
    <div className="flex flex-col gap-0 pb-20">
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
          <div className="max-w-2xl text-white space-y-6 animate-in slide-in-from-left-10 duration-700">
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

      {/* Treatments Intro Section */}
      <section className="bg-secondary/20 py-20 overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <div className="space-y-2 mb-10">
            <p className="text-primary font-bold tracking-tight">More About Us</p>
            <h2 className="text-5xl md:text-6xl font-headline font-bold text-foreground leading-tight">
              Dr. Veena's <br />
              <span className="italic font-normal">treatments</span>
            </h2>
          </div>

          <div className="relative mx-auto max-w-lg">
            <div className="relative aspect-square md:aspect-[4/5] rounded-[10rem] md:rounded-[15rem] overflow-hidden bg-secondary/30 border-[12px] border-white shadow-xl">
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
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="relative">
              {/* Arched Image Header */}
              <div className="relative w-full aspect-[16/9] rounded-t-[20rem] overflow-hidden bg-secondary/30">
                {whyUsImage && (
                  <Image
                    src={whyUsImage.imageUrl}
                    alt="Why Choose Us"
                    fill
                    className="object-cover"
                    data-ai-hint={whyUsImage.imageHint}
                  />
                )}
                {/* Stamp Overlay */}
                <div className="absolute top-1/2 right-10 -translate-y-1/2 w-32 h-32 md:w-48 md:h-48">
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start pt-10">
              <div className="space-y-6">
                <h3 className="text-3xl font-headline font-bold text-foreground">Why Dr. Veena's Skin Clinic</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We believe that every skin type is unique, and so we offer personalized Skin, Hair and Laser treatments tailored to your individual needs.
                </p>
              </div>
              <div className="space-y-6">
                <h3 className="text-3xl font-headline font-bold text-foreground">World-Class Technology</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Where Advanced Skin Science Comes Alive, we invest only in Technologies that are globally trusted, FDA-cleared, and clinically validated.
                </p>
                <Link href="/doctors" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all group">
                  More About Us <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section (Requested Design) */}
      <section className="py-24 bg-secondary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="space-y-4">
              <p className="text-primary font-bold tracking-tight">Testimonials</p>
              <h2 className="text-5xl md:text-6xl font-headline font-bold text-foreground leading-tight">
                Stories of our <br />
                <span className="italic font-normal">clients</span>
              </h2>
            </div>

            <div className="relative pt-12">
               {/* Quote Mark Decoration */}
               <div className="text-primary opacity-10 absolute -top-8 -left-8 select-none pointer-events-none">
                 <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor">
                   <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C20.1216 16 21.017 16.8954 21.017 18V21C21.017 22.1046 20.1216 23 19.017 23H16.017C14.9124 23 14.017 22.1046 14.017 21ZM14.017 21C14.017 21.9215 13.5137 22.7237 12.7663 23.149C11.5369 23.8436 10.017 23.2797 10.017 21.8614V17.017C10.017 14.017 11.017 11.017 14.017 9.017C14.017 9.017 15.017 10.017 14.017 11.017C12.017 12.517 12.017 14.017 12.017 15.017H14.017C15.1216 15.017 16.017 15.9124 16.017 17.017V21H14.017ZM3.017 21L3.017 18C3.017 16.8954 3.91243 16 5.017 16H8.017C9.12157 16 10.017 16.8954 10.017 18V21C10.017 22.1046 9.12157 23 8.017 23H5.017C3.91243 23 3.017 22.1046 3.017 21ZM3.017 21C3.017 21.9215 2.51368 22.7237 1.76632 23.149C0.53691 23.8436 -0.983 23.2797 -0.983 21.8614V17.017C-0.983 14.017 0.017 11.017 3.017 9.017C3.017 9.017 4.017 10.017 3.017 11.017C1.017 12.517 1.017 14.017 1.017 15.017H3.017C4.12157 15.017 5.017 15.9124 5.017 17.017V21H3.017Z" />
                 </svg>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                 <div className="space-y-6">
                    <p className="text-2xl md:text-3xl text-foreground/80 leading-relaxed font-body">
                      "Dr. Veena is the best doctor that exists in Angamaly today. You can very well go to her and trust that she will give you the best solution to all your problems."
                    </p>
                    <div className="pt-4 border-t border-primary/10">
                      <p className="text-xl font-bold text-primary">Lakshmi Menon</p>
                      <p className="text-sm text-muted-foreground uppercase tracking-wider">Airhostess</p>
                    </div>
                 </div>

                 <div className="space-y-6 hidden md:block">
                    <p className="text-2xl md:text-3xl text-foreground/80 leading-relaxed font-body">
                      "I am really impressed with the results. My skin patches were cleared within a few sessions. Thank you for the care and honest advice."
                    </p>
                    <div className="pt-4 border-t border-primary/10">
                      <p className="text-xl font-bold text-primary">Layan</p>
                      <p className="text-sm text-muted-foreground uppercase tracking-wider">Doctor</p>
                    </div>
                 </div>
               </div>

               <div className="pt-16 flex items-center justify-between mt-12">
                 <div className="flex gap-2">
                    <div className="h-1 w-16 bg-primary rounded-full" />
                    <div className="h-1 w-16 bg-primary/10 rounded-full" />
                 </div>
                 <Link href="/gallery" className="inline-flex items-center gap-2 text-foreground font-bold hover:text-primary transition-all group">
                    See More Stories <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                 </Link>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Dr. Veena */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
            {doctorImage && (
              <Image
                src={doctorImage.imageUrl}
                alt={doctorImage.description}
                fill
                className="object-cover"
                data-ai-hint={doctorImage.imageHint}
              />
            )}
            <div className="absolute bottom-6 left-6 right-6 bg-white/80 backdrop-blur-md p-6 rounded-2xl">
              <p className="font-headline font-bold text-2xl text-primary">Dr. Veena Gopinath</p>
              <p className="text-sm text-muted-foreground">MD, Dermatology & Aesthetic Medicine</p>
            </div>
          </div>
          <div className="space-y-6">
            <h2 className="text-4xl font-headline font-bold text-primary">Expert Care for Every Skin Story</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Dr. Veena Gopinath is a renowned dermatologist with over 15 years of experience in helping patients achieve healthy, beautiful skin. Her approach blends medical precision with aesthetic artistry.
            </p>
            <ul className="space-y-4">
              {[
                "Gold Medalist in Dermatology",
                "Advanced Training in Laser Procedures",
                "Personalized Patient-Centric Approach",
                "State-of-the-Art Clinical Facilities"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-foreground font-medium">
                  <CheckCircle2 className="h-5 w-5 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
            <Button asChild className="mt-4 bg-primary text-primary-foreground font-headline">
              <Link href="/doctors">Read Full Profile</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="container mx-auto px-4 mb-20">
        <div className="bg-primary rounded-[2rem] p-12 text-center space-y-6 text-primary-foreground">
          <h2 className="text-4xl font-headline font-bold">Ready to reveal your skin's secret?</h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Book a consultation today and start your journey towards healthy, radiant skin with Dr. Veena Gopinath.
          </p>
          <div className="pt-4">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 rounded-full px-10 text-lg font-headline">
              <Link href="/booking">Book Now</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
