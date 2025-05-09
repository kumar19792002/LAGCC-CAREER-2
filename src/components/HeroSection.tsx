import React from "react";
import { Button } from "./ui/button";
import { motion } from "framer-motion";

interface HeroSectionProps {
  headline?: string;
  subheadline?: string;
  ctaText?: string;
  onCtaClick?: () => void;
}

const HeroSection = ({
  headline = "Fast-Track Your Career Goals with TAPCareer",
  subheadline = "Get a personalized resume review and a clear roadmap before you meet with a career advisor",
  ctaText = "Get Started Now",
  onCtaClick = () => console.log("CTA clicked"),
}: HeroSectionProps) => {
  return (
    <section className="relative w-full bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-20 md:py-32 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtMS4zNiAwLTIuNS0xLjEyNS0yLjUtMi41IDAtMS4zODggMS4xNC0yLjUgMi41LTIuNSAxLjM2IDAgMi41IDEuMTEyIDIuNSAyLjUgMCAxLjM3NS0xLjE0IDIuNS0yLjUgMi41ek0xOSAzNmMtMS4zNiAwLTIuNS0xLjEyNS0yLjUtMi41IDAtMS4zODggMS4xNC0yLjUgMi41LTIuNSAxLjM2IDAgMi41IDEuMTEyIDIuNSAyLjUgMCAxLjM3NS0xLjE0IDIuNS0yLjUgMi41eiIgZmlsbD0iI2ZmZiIvPjwvZz48L3N2Zz4=')] bg-repeat"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {headline}
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-blue-100 mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Button
              size="lg"
              className="bg-white text-blue-800 hover:bg-blue-50 text-lg px-8 py-6 h-auto font-medium rounded-full shadow-lg hover:shadow-xl transition-all"
              onClick={onCtaClick}
            >
              {ctaText}
            </Button>
          </motion.div>
        </div>

        {/* Abstract shapes */}
        <div className="hidden md:block absolute -bottom-16 -left-16 w-64 h-64 bg-blue-600 rounded-full opacity-20"></div>
        <div className="hidden md:block absolute -top-20 -right-20 w-80 h-80 bg-blue-500 rounded-full opacity-10"></div>
      </div>
    </section>
  );
};

export default HeroSection;
