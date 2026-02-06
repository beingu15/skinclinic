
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
            <p className="text-primary font-medium tracking-tight">More About Us</p>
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

      {/* Why Choose Us Section (Based on reference image) */}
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
                  We believe that every skin type is unique, And so we offer personalized Skin, Hair and Laser treatments tailored to your individual needs.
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

      {/* Trust & Features */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {quickServices.map((service, idx) => (
            <Card key={idx} className="border-none bg-primary/10 hover:bg-primary/20 transition-all duration-300 shadow-lg">
              <CardContent className="p-8 space-y-4">
                <div className="bg-white p-3 rounded-full w-fit text-accent shadow-sm">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-headline font-bold text-primary">{service.title}</h3>
                <p className="text-muted-foreground">{service.desc}</p>
                <Link href="/services" className="inline-flex items-center text-accent font-bold group">
                  Learn more <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* About Dr. Veena */}
      <section className="bg-secondary/30 py-20">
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

      {/* Testimonials */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-4xl font-headline font-bold text-primary">What Our Patients Say</h2>
          <div className="flex justify-center gap-1">
            {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="h-5 w-5 fill-accent text-accent" />)}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              text: "Dr. Veena completely transformed my skin. My adult acne is finally gone after years of struggle.",
              author: "Priya Sharma",
              image: "https://picsum.photos/seed/p1/100/100"
            },
            {
              text: "The clinic environment is so serene. The staff is professional and the results from my laser treatment were incredible.",
              author: "Rahul Varma",
              image: "https://picsum.photos/seed/p2/100/100"
            },
            {
              text: "Highly recommend for any aesthetic concerns. Very honest consultation and natural-looking results.",
              author: "Ananya Iyer",
              image: "https://picsum.photos/seed/p3/100/100"
            }
          ].map((t, idx) => (
            <Card key={idx} className="bg-background border-none shadow-md">
              <CardContent className="p-8 space-y-6 text-center italic text-muted-foreground">
                <p>"{t.text}"</p>
                <div className="flex flex-col items-center gap-2 not-italic">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden">
                    <Image src={t.image} alt={t.author} fill className="object-cover" />
                  </div>
                  <span className="font-bold text-primary">{t.author}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="container mx-auto px-4">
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
