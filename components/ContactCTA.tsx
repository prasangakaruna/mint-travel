"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Image from "next/image";
import { Send, Phone, Mail, MapPin, Check } from "lucide-react";

export default function ContactCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);

  const parallaxRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: parallaxRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" ref={parallaxRef} className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <motion.div style={{ y: parallaxY }} className="absolute inset-0 -top-[15%] -bottom-[15%]">
        <Image
          src="https://images.unsplash.com/photo-1517960413843-0aee8e2b3285?w=1920&q=80"
          alt="African Sunset"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-primary/92" />
      </motion.div>

      <div
        ref={ref}
        className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left - Info */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-accent-light font-semibold text-sm tracking-[0.3em] uppercase mb-4"
            >
              Our Approach
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-3xl sm:text-4xl md:text-5xl text-white leading-tight"
            >
              Remote,{" "}
              <span className="italic text-accent-light">Exclusive,</span>{" "}
              Seamless
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/70 mt-5 text-base md:text-lg leading-relaxed"
            >
              We believe direct dialogue is essential in tailoring your travel
              experience. We favour engaging conversations over digital
              exchanges, ensuring your travel vision is clearly understood and
              promptly supported.
            </motion.p>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 space-y-4"
            >
              <a
                href="tel:+441273074734"
                className="flex items-center gap-3 text-white/80 hover:text-accent-light transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-white/50 mb-0.5">UK</p>
                  <p className="text-sm">+44 1273 074 734</p>
                </div>
              </a>
              <a
                href="tel:+15855056307"
                className="flex items-center gap-3 text-white/80 hover:text-accent-light transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-white/50 mb-0.5">USA</p>
                  <p className="text-sm">+1 585 505 6307</p>
                </div>
              </a>
              <a
                href="mailto:enquiries@minttravel.com"
                className="flex items-center gap-3 text-white/80 hover:text-accent-light transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <p className="text-sm">enquiries@minttravel.com</p>
              </a>
              <div className="flex items-center gap-3 text-white/80">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <p className="text-sm">
                  Studio 8, Beaconsfield Studios, Brighton, UK, BN1 4QL
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/15">
              <h3 className="font-serif text-2xl text-white mb-1">
                Plan Your Safari
              </h3>
              <p className="text-white/60 text-sm mb-6">
                Get in touch and let&apos;s start planning your journey.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    required
                    className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-accent-light focus:ring-1 focus:ring-accent/20 transition-all"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-accent-light focus:ring-1 focus:ring-accent/20 transition-all"
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-accent-light focus:ring-1 focus:ring-accent/20 transition-all"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-accent-light focus:ring-1 focus:ring-accent/20 transition-all"
                />
                <select className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-white/70 text-sm focus:outline-none focus:border-accent-light focus:ring-1 focus:ring-accent/20 transition-all appearance-none">
                  <option value="" className="text-foreground">
                    Choose Destination
                  </option>
                  <option value="kenya" className="text-foreground">
                    Kenya
                  </option>
                  <option value="tanzania" className="text-foreground">
                    Tanzania
                  </option>
                  <option value="botswana" className="text-foreground">
                    Botswana
                  </option>
                  <option value="namibia" className="text-foreground">
                    Namibia
                  </option>
                  <option value="uganda" className="text-foreground">
                    Uganda
                  </option>
                  <option value="rwanda" className="text-foreground">
                    Rwanda
                  </option>
                  <option value="zimbabwe" className="text-foreground">
                    Zimbabwe
                  </option>
                </select>
                <textarea
                  placeholder="Tell us about your ideal journey..."
                  rows={3}
                  className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-accent-light focus:ring-1 focus:ring-accent/20 transition-all resize-none"
                />
                <button
                  type="submit"
                  className="w-full bg-accent hover:bg-accent-dark text-white py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-accent/30"
                >
                  {submitted ? (
                    <>
                      <Check className="w-4 h-4" />
                      Enquiry Sent!
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Submit Enquiry
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
