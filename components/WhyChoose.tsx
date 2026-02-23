"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Image from "next/image";
import { Compass, Shield, Heart, Globe } from "lucide-react";

const features = [
  {
    icon: Compass,
    title: "Private Safaris",
    subtitle: "Tailor Made",
    description:
      "Every journey is individually crafted, shaped around your specific interests, pace, and ambitions for your African adventure.",
  },
  {
    icon: Globe,
    title: "Navigating Access",
    subtitle: "Challenging Destinations",
    description:
      "We specialise in providing curious travellers with access to regions and communities that would otherwise prove challenging.",
  },
  {
    icon: Shield,
    title: "Trusted Partners",
    subtitle: "Local Expertise",
    description:
      "Long-standing relationships with trusted local partners, built over decades, enable us to craft meaningful African journeys.",
  },
  {
    icon: Heart,
    title: "Mutual Benefit",
    subtitle: "Responsible Travel",
    description:
      "We are committed to offering unique travel opportunities that are mutually beneficial to all involved — travellers and communities alike.",
  },
];

export default function WhyChoose() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const parallaxRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: parallaxRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  return (
    <section id="about" className="relative overflow-hidden">
      {/* Parallax Background Image */}
      <div ref={parallaxRef} className="relative py-20 md:py-32">
        <motion.div style={{ y: parallaxY }} className="absolute inset-0 -top-[20%] -bottom-[20%]">
          <Image
            src="https://images.unsplash.com/photo-1535941339077-2dd1c7963098?w=1920&q=80"
            alt="African landscape"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-primary/90" />
        </motion.div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div ref={sectionRef} className="text-center mb-16 md:mb-20">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-accent-light font-semibold text-sm tracking-[0.3em] uppercase mb-4"
            >
              Why Choose Mint Travel
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white"
            >
              Exclusive Journeys to Remote{" "}
              <br className="hidden md:block" />
              Corners of <span className="italic text-accent-light">Africa</span>
            </motion.h2>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {features.map((feature, i) => (
              <FeatureCard key={feature.title} feature={feature} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const Icon = feature.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group text-center p-6 md:p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-500"
    >
      <div className="w-14 h-14 mx-auto rounded-full bg-accent/20 flex items-center justify-center mb-5 group-hover:bg-accent/30 transition-colors duration-300">
        <Icon className="w-6 h-6 text-accent-light" />
      </div>
      <p className="text-accent-light/70 text-xs tracking-[0.2em] uppercase mb-1 font-medium">
        {feature.subtitle}
      </p>
      <h3 className="font-serif text-xl md:text-2xl text-white mb-3">
        {feature.title}
      </h3>
      <p className="text-white/60 text-sm leading-relaxed">
        {feature.description}
      </p>
    </motion.div>
  );
}
