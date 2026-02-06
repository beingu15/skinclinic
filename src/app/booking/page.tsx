
"use client";

import { useState, useEffect, useRef } from "react";
import { Calendar as CalendarIcon, Clock, User, Phone, Mail, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import gsap from "gsap";

export default function BookingPage() {
  const containerRef = useRef(null);
  const [date, setDate] = useState<Date>();
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".booking-header", {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
      });

      gsap.from(".booking-form", {
        x: -50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.2
      });

      gsap.from(".booking-sidebar", {
        x: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.4
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="container mx-auto px-4 py-32 text-center space-y-6">
        <div className="h-20 w-20 bg-accent/20 text-accent rounded-full flex items-center justify-center mx-auto mb-8">
          <ChevronRight className="h-10 w-10 rotate-90" />
        </div>
        <h1 className="text-4xl font-headline font-bold text-primary">Booking Confirmed!</h1>
        <p className="text-lg text-muted-foreground max-w-md mx-auto">
          Thank you for choosing Dr. Veena's Skin Clinic. We have received your request and will call you shortly to confirm the appointment.
        </p>
        <Button asChild variant="outline" className="mt-8 border-primary text-primary hover:bg-primary/10">
          <a href="/">Back to Home</a>
        </Button>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="py-20 overflow-x-hidden">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center space-y-4 mb-12 booking-header">
          <h1 className="text-5xl font-headline font-bold text-primary">Book an Appointment</h1>
          <p className="text-lg text-muted-foreground">Take the first step towards your skin transformation today.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 booking-form">
            <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 rounded-3xl shadow-xl border border-primary/10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground flex items-center gap-2">
                    <User className="h-4 w-4 text-accent" /> Full Name
                  </label>
                  <Input placeholder="John Doe" required className="rounded-xl border-primary/20" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground flex items-center gap-2">
                    <Phone className="h-4 w-4 text-accent" /> Phone Number
                  </label>
                  <Input type="tel" placeholder="+91 98765 43210" required className="rounded-xl border-primary/20" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground flex items-center gap-2">
                    <Mail className="h-4 w-4 text-accent" /> Email Address
                  </label>
                  <Input type="email" placeholder="john@example.com" required className="rounded-xl border-primary/20" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground flex items-center gap-2">
                    Service Required
                  </label>
                  <Select>
                    <SelectTrigger className="rounded-xl border-primary/20">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="consultation">Consultation</SelectItem>
                      <SelectItem value="facial">Medical Facial</SelectItem>
                      <SelectItem value="laser">Laser Therapy</SelectItem>
                      <SelectItem value="peel">Chemical Peel</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground flex items-center gap-2">
                    <CalendarIcon className="h-4 w-4 text-accent" /> Preferred Date
                  </label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-full justify-start text-left font-normal rounded-xl border-primary/20",
                          !date && "text-muted-foreground"
                        )}
                      >
                        {date ? format(date, "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                        disabled={(date) => date < new Date()}
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground flex items-center gap-2">
                    <Clock className="h-4 w-4 text-accent" /> Preferred Time
                  </label>
                  <Select>
                    <SelectTrigger className="rounded-xl border-primary/20">
                      <SelectValue placeholder="Select time slot" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="morning">Morning (10 AM - 1 PM)</SelectItem>
                      <SelectItem value="afternoon">Afternoon (2 PM - 5 PM)</SelectItem>
                      <SelectItem value="evening">Evening (6 PM - 8 PM)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">Additional Notes</label>
                <Textarea placeholder="Tell us about your skin concerns..." className="rounded-xl border-primary/20 min-h-[120px]" />
              </div>
              <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-lg font-headline py-6 rounded-xl">
                Request Appointment
              </Button>
            </form>
          </div>

          <div className="space-y-8 booking-sidebar">
            <div className="bg-primary/10 p-8 rounded-3xl space-y-6">
              <h3 className="text-2xl font-headline font-bold text-primary">Why Book with Us?</h3>
              <ul className="space-y-4">
                {[
                  "Expert Consultation by Dr. Veena",
                  "Personalized Skin Reports",
                  "FDA Approved Technologies",
                  "No Wait Time for Pre-booked Sessions"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm font-medium">
                    <div className="h-2 w-2 rounded-full bg-accent mt-1.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-secondary/40 p-8 rounded-3xl space-y-4">
              <h3 className="text-xl font-headline font-bold text-primary">Need Help?</h3>
              <p className="text-sm text-muted-foreground">Call us directly for urgent appointments or specific queries.</p>
              <p className="text-lg font-bold text-accent">+91 98765 43210</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
