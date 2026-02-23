"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Image from "next/image";

const galleryItems = [
  {
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&q=80",
    label: "Remote Locations",
    sublabel: "Damaraland",
  },
  {
    image:
      "https://images.unsplash.com/photo-1549366021-9f761d450615?w=600&q=80",
    label: "Wildlife Encounters",
    sublabel: "Ruaha National Park",
  },
  {
    image:
      "https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=600&q=80",
    label: "Exclusive Access",
    sublabel: "Angama Safari Camp",
  },
];

export default function ParallaxGallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section className="py-20 md:py-32 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={sectionRef} className="text-center mb-16 md:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-accent font-semibold text-sm tracking-[0.3em] uppercase mb-4"
          >
            Why Choose Mint Travel?
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-foreground max-w-3xl mx-auto"
          >
            Remote, <span className="italic text-accent">Exclusive,</span>{" "}
            Seamless
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto mt-5 text-base md:text-lg leading-relaxed"
          >
            Our independence allows us to remain fully dedicated to designing
            bespoke experiences that reflect the unique preferences of each
            client.
          </motion.p>
        </div>

        {/* Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {galleryItems.map((item, i) => (
            <GalleryItem key={item.label} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryItem({
  item,
  index,
}: {
  item: (typeof galleryItems)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const parallaxRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: parallaxRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className={`group ${index === 1 ? "md:mt-12" : ""}`}
    >
      <div
        ref={parallaxRef}
        className="relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer"
      >
        <motion.div style={{ y: imageY }} className="absolute inset-0 -top-[15%] -bottom-[15%]">
          <Image
            src={item.image}
            alt={item.label}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
          <p className="text-accent-light text-xs tracking-[0.15em] uppercase mb-1 font-semibold">
            {item.sublabel}
          </p>
          <h3 className="font-serif text-xl md:text-2xl text-white">
            {item.label}
          </h3>
        </div>
      </div>
    </motion.div>
  );
}
