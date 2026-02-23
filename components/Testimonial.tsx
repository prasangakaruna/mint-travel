"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Image from "next/image";
import { Quote } from "lucide-react";

export default function Testimonial() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const parallaxRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: parallaxRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);

  return (
    <section ref={parallaxRef} className="relative py-24 md:py-40 overflow-hidden">
      {/* Parallax Background */}
      <motion.div style={{ y: parallaxY }} className="absolute inset-0 -top-[25%] -bottom-[25%]">
        <Image
          src="https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=1920&q=80"
          alt="Sunset Safari"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-primary/80" />
      </motion.div>

      {/* Content */}
      <div
        ref={ref}
        className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="w-16 h-16 mx-auto mb-8 rounded-full bg-accent/20 flex items-center justify-center"
        >
          <Quote className="w-7 h-7 text-accent-light" />
        </motion.div>

        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white leading-snug italic"
        >
          Mint Travel are true specialists in accessing{" "}
          <span className="text-accent-light not-italic font-bold">the wilderness</span>.
          They know where to go and importantly, when to go there. Highly{" "}
          <span className="text-accent-light not-italic font-bold">recommended</span>.
        </motion.blockquote>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10"
        >
          <div className="w-16 h-16 mx-auto mb-4 rounded-full overflow-hidden border-2 border-accent-light">
            <Image
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80"
              alt="Client"
              width={64}
              height={64}
              className="object-cover w-full h-full"
            />
          </div>
          <p className="text-white font-medium text-lg">Ed Charles</p>
          <p className="text-white/60 text-sm mt-1">
            BAFTA & Emmy Award Winning Film Producer
          </p>
        </motion.div>
      </div>
    </section>
  );
}
