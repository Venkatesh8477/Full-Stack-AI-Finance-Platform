import { Inter } from "next/font/google";
import Header from "@/components/header";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
const inter = Inter({ subsets: ["latin"] });
import {Toaster} from 'sonner';
import {
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
export const metadata = {
title: "NeuroLedger AI — Smart Finance, Smarter Stack",
description: "A full-stack AI-powered finance platform built with Next.js, Supabase, Tailwind, Prisma, Inngest, ArcJet, and Shadcn UI. Designed for seamless data flow, real-time insights, and scalable intelligence."
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
    <html lang="en">
      <body
        className={`${inter.className}`}
      >
        <Header/>
        <main className="min-h-screen">{children}</main>
        <Toaster richColors/>
         {/* <footer className="bg-blue-50 py-12">
            <div className="container mx-auto px-4 text-center text-gray-600">
              <p>Made with 💗 by RoadsideCoder</p>
            </div>
          </footer> */}
        <footer className="bg-white py-12 border-t border-gray-200">
  <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
    {/* Branding */}
    <div>
      <div className="flex items-center mb-4">
        <img src="/logo.png.jpg" alt="FinGence" className="h-8 w-auto" />
        <span className="ml-2 text-xl font-bold text-gray-900">FinGence</span>
      </div>
      <p className="text-gray-600 text-sm">
        AI-driven finance tools for a clearer, brighter tomorrow.
      </p>
    </div>

    {/* Products */}
    <div>
      <h4 className="mb-3 text-gray-800 font-medium">Products</h4>
      <ul className="space-y-2 text-gray-600 text-sm">
        {["Dashboard","Analytics","Budget Planner","Reports"].map(item => (
          <li key={item}>
            <a href="#" className="hover:text-blue-500 transition-colors">
              {item}
            </a>
          </li>
        ))}
      </ul>
    </div>

    {/* Resources */}
    <div>
      <h4 className="mb-3 text-gray-800 font-medium">Resources</h4>
      <ul className="space-y-2 text-gray-600 text-sm">
        {["Help Center","Blog","API Docs","Privacy Policy"].map(item => (
          <li key={item}>
            <a href="#" className="hover:text-blue-500 transition-colors">
              {item}
            </a>
          </li>
        ))}
      </ul>
    </div>

    {/* Contact & Social */}
    <div>
      <h4 className="mb-3 text-gray-800 font-medium">Contact Us</h4>
      <p className="flex items-center text-gray-600 text-sm mb-2">
        <Mail className="mr-2 text-blue-500" size={16} /> support@fingence.ai
      </p>
      <p className="flex items-center text-gray-600 text-sm mb-4">
        <Phone className="mr-2 text-blue-500" size={16} /> +1 (800) 123-4567
      </p>
      <div className="flex space-x-4">
        {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
          <a
            key={i}
            href="#"
            className="text-gray-600 hover:text-blue-500 transition-colors"
            aria-label="social"
          >
            <Icon size={20} />
          </a>
        ))}
      </div>
    </div>
  </div>

  {/* Bottom legal line */}
  <div className="mt-10 text-center text-gray-500 text-sm">
    © {new Date().getFullYear()} FinGence. All rights reserved.
    <br />
    Designed & Developed by the FinGence Team
  </div>
</footer>
      </body>
    </html>
    </ClerkProvider>
  );
}
