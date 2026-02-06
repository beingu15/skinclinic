"use client";

import { Instagram, Phone, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function FloatingSocials() {
  const actions = [
    {
      icon: <MessageCircle className="h-6 w-6" />,
      label: "WhatsApp",
      href: "https://wa.me/919876543210",
      color: "bg-[#25D366]",
    },
    {
      icon: <Instagram className="h-6 w-6" />,
      label: "Instagram",
      href: "https://instagram.com",
      color: "bg-gradient-to-tr from-[#f09433] via-[#e6683c] via-[#dc2743] to-[#bc1888]",
    },
    {
      icon: <Phone className="h-6 w-6" />,
      label: "Call Us",
      href: "tel:+919876543210",
      color: "bg-primary",
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      {actions.map((action, idx) => (
        <a
          key={idx}
          href={action.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "group relative flex items-center justify-center h-14 w-14 rounded-full text-white shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95",
            action.color
          )}
          aria-label={action.label}
        >
          {action.icon}
          <span className="absolute right-full mr-4 px-3 py-1 bg-white text-foreground text-sm font-bold rounded-lg shadow-xl opacity-0 translate-x-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 whitespace-nowrap pointer-events-none border border-primary/10">
            {action.label}
          </span>
        </a>
      ))}
    </div>
  );
}
