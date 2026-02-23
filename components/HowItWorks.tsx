"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, FileText, Plane } from "lucide-react";

const steps = [
  {
    icon: Phone,
    step: "01",
    title: "Initial Consultation",
    description:
      "Our approach begins with a direct conversation. Speaking by phone or meeting in person allows us to explore your travel goals, interests, dates, and other considerations on a deeper level.",
  },
  {
    icon: FileText,
    step: "02",
    title: "Preparing for Departure",
    description:
      "We handle all the necessary pre-departure details, including health guidelines, visa application instructions, luggage recommendations, and other essential information to keep your preparations clear and straightforward.",
  },
  {
    icon: Plane,
    step: "03",
    title: "During Your Journey",
    description:
      "Once your journey is underway, we remain on hand to ensure every detail proceeds as planned. Our teams will welcome you at the airport and ensure that accommodations, guides, and drivers are informed of any special requests.",
  },
];

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="process" className="py-20 md:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={ref} className="text-center mb-16 md:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-accent font-semibold text-sm tracking-[0.3em] uppercase mb-4"
          >
            How It Works
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-foreground"
          >
            Our <span className="italic text-accent">Process</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto mt-5 text-base md:text-lg leading-relaxed"
          >
            We believe meaningful travel begins with genuine connections. We
            take the time to understand each client&apos;s interests to create
            carefully tailored itineraries.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gray-200 -translate-y-1/2" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
            {steps.map((step, i) => (
              <StepCard key={step.step} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StepCard({
  step,
  index,
}: {
  step: (typeof steps)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const Icon = step.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="relative text-center group"
    >
      {/* Step Number & Icon */}
      <div className="relative z-10 mx-auto mb-6">
        <div className="w-20 h-20 mx-auto rounded-full bg-accent/5 border-2 border-gray-200 flex items-center justify-center group-hover:border-accent group-hover:bg-accent/10 transition-all duration-500 relative">
          <Icon className="w-8 h-8 text-accent" />
          {/* Step Number Badge */}
          <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent text-white text-xs font-bold flex items-center justify-center shadow-lg shadow-accent/30">
            {step.step}
          </div>
        </div>
      </div>

      {/* Content */}
      <h3 className="font-serif text-xl md:text-2xl text-foreground mb-3">
        {step.title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mx-auto">
        {step.description}
      </p>
    </motion.div>
  );
}
