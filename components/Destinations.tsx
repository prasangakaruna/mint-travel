"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const destinations = [
  {
    name: "New York",
    subtitle: "The City That Never Sleeps",
    image:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80",
    description: "Explore iconic landmarks, Broadway shows, and world-class dining in Manhattan and beyond.",
  },
  {
    name: "Los Angeles",
    subtitle: "Hollywood & Beaches",
    image:
      "https://images.unsplash.com/photo-1534190760961-74e8c1c5c3da?w=800&q=80",
    description: "Sun-kissed beaches, celebrity culture, and endless entertainment on the West Coast.",
  },
  {
    name: "Miami",
    subtitle: "Art Deco & Nightlife",
    image:
      "https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?w=800&q=80",
    description: "Vibrant nightlife, stunning beaches, and colorful Art Deco architecture in South Beach.",
  },
  {
    name: "Las Vegas",
    subtitle: "Entertainment Capital",
    image:
      "https://images.unsplash.com/photo-1605833556294-ea5c7a74f57d?w=800&q=80",
    description: "World-famous casinos, shows, fine dining, and the dazzling lights of the Strip.",
  },
  {
    name: "San Francisco",
    subtitle: "Golden Gate & Tech Hub",
    image:
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&q=80",
    description: "Iconic bridges, cable cars, Alcatraz, and the charm of Fisherman's Wharf.",
  },
  {
    name: "Hawaii",
    subtitle: "Tropical Paradise",
    image:
      "https://images.unsplash.com/photo-1507876466758-bc54f384809c?w=800&q=80",
    description: "Lush volcanoes, pristine beaches, and the spirit of Aloha across the islands.",
  },
];

export default function Destinations() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="destinations" className="py-12 md:py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={ref} className="text-center mb-16 md:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-accent font-semibold text-sm tracking-[0.3em] uppercase mb-4"
          >
            Destinations
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-foreground"
          >
            Where We <span className="italic text-accent">Operate</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto mt-5 text-base md:text-lg leading-relaxed"
          >
            From the bright lights of New York to the tropical shores of
            Hawaii, discover unforgettable experiences across America&apos;s
            most iconic destinations.
          </motion.p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {destinations.map((dest, i) => (
            <DestinationCard key={dest.name} destination={dest} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function DestinationCard({
  destination,
  index,
}: {
  destination: (typeof destinations)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`group relative rounded-2xl overflow-hidden cursor-pointer ${
        index === 0
          ? "sm:col-span-2 sm:row-span-2 aspect-[4/3] sm:aspect-auto sm:h-full"
          : "aspect-[4/3]"
      }`}
    >
      {/* Image */}
      <Image
        src={destination.image}
        alt={destination.name}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-110"
        sizes={index === 0 ? "(max-width: 640px) 100vw, 66vw" : "(max-width: 640px) 100vw, 33vw"}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-all duration-500 group-hover:from-black/80" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-7">
        <div className="transform transition-transform duration-500 group-hover:-translate-y-2">
          <p className="text-accent-light text-xs tracking-[0.2em] uppercase mb-1 font-semibold">
            {destination.subtitle}
          </p>
          <h3
            className={`font-serif text-white font-bold ${
              index === 0 ? "text-3xl md:text-4xl" : "text-xl md:text-2xl"
            }`}
          >
            {destination.name}
          </h3>
          <p className="text-white/70 text-sm mt-2 max-w-xs opacity-0 transform translate-y-3 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
            {destination.description}
          </p>
        </div>

        {/* Arrow */}
        <div className="absolute top-5 right-5 w-10 h-10 rounded-full bg-accent/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
          <ArrowUpRight className="w-5 h-5 text-white" />
        </div>
      </div>
    </motion.div>
  );
}
