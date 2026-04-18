"use client";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useRef } from "react";
const HeroSection = () => {
  const imageRef = useRef(null);
   useEffect(() => {
    const imageElement = imageRef.current;

    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const scrollThreshold = 100;

      if (scrollPosition > scrollThreshold) {
        imageElement.classList.add("scrolled");
      } else {
        imageElement.classList.remove("scrolled");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className = "pb-20 px-4">
     <div className="container mx-auto text-center">
{/* <h1 className="text-5xl md:text-8xl lg:text-[105px] pb-6 gradient-title">
  FinGence: Where Finance <br /> Meets Intelligence
</h1> */}
<h1 className="gradient-title text-4xl md:text-6xl lg:text-[70px] text-center">
  FinGence: Where Finance <br /> Meets Intelligence
</h1>

<p className="text-lg text-gray-600 mb-8 max-w-4xl mx-auto leading-snug">
  Empower your financial journey with AI clarity. FinGence blends smart insights, human context, and powerful automation to help you make smarter decisions instantly.
</p>


<div className = "flex justify-center space-x-4">
    <Link href="/dashboard">
    <Button size = "lg" className = "px-8">Begin Journey
        </Button></Link>
         <Link href="keep deployed link">
    <Button size = "lg" variant = "outline" className = "px-8">LiveVideoLink
        </Button></Link>
</div>
<div className = "hero-image-wrapper mt-5 md:mt-0">
    <div ref ={imageRef} className = "hero-image">
        <Image
  src="/banner.jpg"
  alt="Dashboard Preview"
  width={1080}
  height={720} 
  className="rounded-lg shadow-2xl border mx-auto"
  priority
/>
 </div>
</div>
     </div>
    </div>
  )
}

export default HeroSection;
