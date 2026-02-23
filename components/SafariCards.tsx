"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Users, Clock, DollarSign } from "lucide-react";

const safaris = [
  {
    title: "Helicopter Expedition",
    country: "Kenya",
    image:
      "https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=800&q=80",
    price: "$36,725",
    guests: 4,
    days: 12,
    type: "Private",
  },
  {
    title: "Helicopters Through The Delta",
    country: "Botswana",
    image:
      "https://images.unsplash.com/photo-1549366021-9f761d450615?w=800&q=80",
    price: "$19,824",
    guests: 4,
    days: 11,
    type: "Private",
  },
  {
    title: "Hiking with The Maasai",
    country: "Kenya",
    image:
      "https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?w=800&q=80",
    price: "$13,346",
    guests: 2,
    days: 13,
    type: "Private",
  },
  {
    title: "Big Tuskers Safari",
    country: "Kenya",
    image:
      "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=800&q=80",
    price: "$17,564",
    guests: 4,
    days: 11,
    type: "Private",
  },
  {
    title: "Luxury Desert Safari",
    country: "Namibia",
    image:
      "https://images.unsplash.com/photo-1473800447596-01729482b8eb?w=800&q=80",
    price: "$10,116",
    guests: 2,
    days: 12,
    type: "Private",
  },
  {
    title: "Migration & Great Rift Hike",
    country: "Tanzania",
    image:
      "https://images.unsplash.com/photo-1534177616064-ef1dcfa9ab86?w=800&q=80",
    price: "$12,326",
    guests: 4,
    days: 20,
    type: "Private",
  },
];

export default function SafariCards() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="safaris" className="py-20 md:py-32 bg-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={ref} className="text-center mb-16 md:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-accent font-semibold text-sm tracking-[0.3em] uppercase mb-4"
          >
            Looking for Inspiration
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-foreground"
          >
            Select <span className="italic text-accent">Departures</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto mt-5 text-base md:text-lg leading-relaxed"
          >
            A selection of safaris that illustrate the style of travel we
            promote, ready to be tailored to your personal aspirations.
          </motion.p>
        </div>

        {/* Safari Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {safaris.map((safari, i) => (
            <SafariCard key={safari.title} safari={safari} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SafariCard({
  safari,
  index,
}: {
  safari: (typeof safaris)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100"
    >
      {/* Image */}
      <div className="relative aspect-[3/2] overflow-hidden">
        <Image
          src={safari.image}
          alt={safari.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Badge */}
        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm">
          <span className="text-xs font-semibold text-accent tracking-wide">
            {safari.type}
          </span>
        </div>

        {/* View Arrow */}
        <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-accent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 shadow-lg">
          <ArrowRight className="w-5 h-5 text-white" />
        </div>
      </div>

      {/* Content */}
      <div className="p-5 md:p-6">
        <p className="text-accent font-semibold text-xs tracking-[0.2em] uppercase mb-1">
          {safari.country}
        </p>
        <h3 className="font-serif text-xl md:text-2xl text-foreground mb-4 group-hover:text-accent transition-colors duration-300">
          {safari.title}
        </h3>

        {/* Meta */}
        <div className="flex items-center gap-4 text-muted-foreground text-sm border-t border-gray-100 pt-4">
          <div className="flex items-center gap-1.5">
            <DollarSign className="w-3.5 h-3.5 text-accent" />
            <span>
              From <span className="font-semibold text-foreground">{safari.price}</span>
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-accent" />
            <span>{safari.guests}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-accent" />
            <span>{safari.days} Days</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
