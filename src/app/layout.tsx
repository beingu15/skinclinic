import type {Metadata} from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingSocials } from '@/components/layout/FloatingSocials';

export const metadata: Metadata = {
  title: "Dr. Veena's Skin Clinic | Professional Dermatological Care",
  description: "Expert dermatological care by Dr. Veena Gopinath. Discover the secret to healthy, glowing skin at Dr. Veena's Skin Clinic.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..900;1,400..900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <FloatingSocials />
        <Footer />
      </body>
    </html>
  );
}
