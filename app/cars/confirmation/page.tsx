"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Car,
  Check,
  Download,
  Mail,
  Calendar,
  MapPin,
  Clock,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CarConfirmationPage() {
  return (
    <main className="min-h-screen bg-muted">
      <Navbar solid />

      <section className="pt-28 pb-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
            className="w-20 h-20 mx-auto mb-6 rounded-full bg-accent/10 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.3 }}
              className="w-14 h-14 rounded-full bg-accent flex items-center justify-center"
            >
              <Check className="w-7 h-7 text-white" strokeWidth={3} />
            </motion.div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-serif text-3xl md:text-4xl text-foreground font-bold mb-2"
          >
            Car Reserved!
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-muted-foreground mb-8"
          >
            Your rental confirmation has been sent to your email.
          </motion.p>

          {/* Booking Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-2xl border border-border p-6 text-left mb-6"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <Car className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">Toyota Camry</p>
                  <p className="text-xs text-muted-foreground">Sedan · Automatic</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Booking Ref</p>
                <p className="text-sm font-black text-accent">MT-CR4521</p>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-4 py-4 border-y border-border">
              <div>
                <div className="flex items-center gap-1 text-muted-foreground text-xs mb-0.5">
                  <MapPin className="w-3 h-3" /> Pick-up
                </div>
                <p className="font-semibold text-foreground text-sm">Airport Terminal 1</p>
                <p className="text-xs text-muted-foreground">Mar 15, 2026 · 10:00 AM</p>
              </div>
              <div>
                <div className="flex items-center gap-1 text-muted-foreground text-xs mb-0.5">
                  <MapPin className="w-3 h-3" /> Drop-off
                </div>
                <p className="font-semibold text-foreground text-sm">Airport Terminal 1</p>
                <p className="text-xs text-muted-foreground">Mar 18, 2026 · 10:00 AM</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-4 text-sm">
              <div>
                <div className="flex items-center gap-1 text-muted-foreground text-xs mb-0.5">
                  <Calendar className="w-3 h-3" /> Duration
                </div>
                <p className="font-semibold text-foreground">3 Days</p>
              </div>
              <div>
                <div className="flex items-center gap-1 text-muted-foreground text-xs mb-0.5">
                  <Car className="w-3 h-3" /> Add-ons
                </div>
                <p className="font-semibold text-foreground">Full Insurance</p>
              </div>
              <div>
                <div className="flex items-center gap-1 text-muted-foreground text-xs mb-0.5">
                  <Clock className="w-3 h-3" /> Mileage
                </div>
                <p className="font-semibold text-foreground">Unlimited</p>
              </div>
            </div>

            {/* Total */}
            <div className="flex justify-between mt-5 pt-4 border-t border-border">
              <span className="font-bold text-foreground">Total Paid</span>
              <span className="font-black text-xl text-foreground">$202</span>
            </div>
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-3 justify-center"
          >
            <button className="flex items-center justify-center gap-2 bg-accent text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-accent-dark transition-all">
              <Download className="w-4 h-4" />
              Download Voucher
            </button>
            <button className="flex items-center justify-center gap-2 border border-border text-foreground px-6 py-3 rounded-xl font-semibold text-sm hover:bg-white transition-colors">
              <Mail className="w-4 h-4" />
              Email Confirmation
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-10"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark transition-colors"
            >
              Back to Home
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
