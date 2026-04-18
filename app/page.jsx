// import HeroSection from "@/components/hero";
// import "./globals.css";
// export default function Home() {
//   return (
//     <div className = "mt-40">
// <HeroSection/>

//     </div>
//   );
// }
import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import {
  featuresData,
  howItWorksData,
  statsData,
  testimonialsData,
} from "@/data/landing";
import HeroSection from "@/components/hero";
import Link from "next/link";
import { Globe, CreditCard, BarChart, PieChart, CheckCircle, Rocket } from "lucide-react"; // Fresh icons

const Page = () => {
  return (
    <div className="mt-40 bg-purple">
     
      {/* Hero Section */}
      <HeroSection />

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-l from-teal-600 to-cyan-500 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {statsData.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-bold text-yellow-300 mb-2">{stat.value}</div>
                <div className="text-lg font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white shadow-lg rounded-lg">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-semibold text-center mb-12 text-gray-800">
            Unleash the Power of Smart Finance with FinGence
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuresData.map((feature, index) => (
              <Card className="p-6 bg-gradient-to-r from-teal-300 via-teal-500 to-teal-700 text-white shadow-xl rounded-lg hover:scale-105 transition-transform duration-300" key={index}>
                <CardContent className="space-y-4 pt-4 text-center">
                  <div className="text-4xl text-yellow-200">{feature.icon}</div>
                  <h3 className="text-2xl font-semibold text-white">{feature.title}</h3>
                  <p className="text-gray-100">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-600">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-semibold text-center mb-16 text-white">How FinGence Makes Finance Effortless</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {howItWorksData.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-teal-300 to-teal-600 text-white rounded-full flex items-center justify-center mx-auto mb-6">
                  {step.icon}
                </div>
                <h3 className="text-xl font-semibold mb-4 text-white">{step.title}</h3>
                <p className="text-gray-100">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-semibold text-center mb-16 text-white">
            Hear from Our Valued Customers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonialsData.map((testimonial, index) => (
              <Card key={index} className="p-6 bg-white shadow-lg rounded-lg hover:shadow-2xl transition-shadow duration-300">
                <CardContent className="pt-4">
                  <div className="flex items-center mb-4">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      width={50}
                      height={50}
                      className="rounded-full"
                    />
                    <div className="ml-4">
                      <div className="font-semibold text-gray-800">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">{testimonial.role}</div>
                    </div>
                  </div>
                  <p className="text-gray-600 italic">{testimonial.quote}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-semibold text-white mb-4">
    Ready to Take Charge of Your Finances?
          </h2>
          <p className="text-white text-lg mb-8 max-w-2xl mx-auto">
                        Join the FinGence community of users who are optimizing their finances smarter and more efficiently.
          </p>
          <Link href="/dashboard">
            <Button
              size="lg"
              className="bg-white text-teal-600 hover:bg-teal-50 animate-bounce"
            >
             Get Instant Access with a Free Trial
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Page;
