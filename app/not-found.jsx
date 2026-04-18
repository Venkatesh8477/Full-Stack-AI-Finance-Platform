import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Frown } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-purple-100 to-pink-50 px-6 py-12 text-center animate-fadeIn">
      {/* Icon */}
      <div className="flex items-center justify-center bg-pink-200 rounded-full w-24 h-24 mb-6 animate-bounce shadow-lg transition-transform duration-700">
        <Frown className="w-12 h-12 text-pink-700" />
      </div>

      {/* 404 Heading */}
      <h1 className="text-7xl font-extrabold text-purple-800 tracking-tight mb-4 animate-pulse">
        404
      </h1>

      {/* Subheading */}
      <h2 className="text-2xl font-semibold text-indigo-700 mb-2 animate-fadeIn delay-200">
        Page Not Found
      </h2>

      {/* Description */}
      <p className="text-indigo-500 max-w-md mb-6 animate-fadeIn delay-300">
        The page you're looking for doesn’t exist or has been moved. Try heading back home.
      </p>

      {/* Button */}
      <Link href="/" passHref>
        <Button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 text-base shadow-md hover:scale-105 transition-transform duration-300 animate-fadeIn delay-500">
          ⬅ Return Home
        </Button>
      </Link>
    </div>
  );
}
