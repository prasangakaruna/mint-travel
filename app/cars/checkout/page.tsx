"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Car,
  ChevronRight,
  CreditCard,
  User,
  Mail,
  Phone,
  Shield,
  Lock,
  Check,
  FileText,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CarCheckoutPage() {
  const [step, setStep] = useState(1);

  return (
    <main className="min-h-screen bg-muted">
      <Navbar solid />

      {/* Breadcrumb */}
      <div className="pt-24 pb-4 bg-white border-b border-border/50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/cars" className="hover:text-accent transition-colors">Cars</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-foreground font-medium">Checkout</span>
          </div>
        </div>
      </div>

      {/* Steps */}
      <div className="bg-white border-b border-border/50 py-4">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            {["Driver Details", "Payment", "Confirmation"].map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                  i + 1 <= step ? "bg-accent text-white" : "bg-muted text-muted-foreground"
                }`}>
                  {i + 1 <= step ? <Check className="w-3.5 h-3.5" /> : i + 1}
                </div>
                <span className={`text-sm font-medium hidden sm:block ${i + 1 <= step ? "text-foreground" : "text-muted-foreground"}`}>
                  {s}
                </span>
                {i < 2 && <ChevronRight className="w-4 h-4 text-muted-foreground" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Form */}
            <div className="lg:col-span-2 space-y-6">
              {step === 1 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                  <div className="bg-white rounded-2xl border border-border p-6">
                    <h2 className="font-serif text-xl text-foreground mb-5 flex items-center gap-2">
                      <User className="w-5 h-5 text-accent" />
                      Driver Information
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">First Name</label>
                        <input className="w-full border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-accent" placeholder="John" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">Last Name</label>
                        <input className="w-full border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-accent" placeholder="Doe" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">Email</label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <input className="w-full border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-accent" placeholder="john@email.com" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">Phone</label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <input className="w-full border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-accent" placeholder="+1 555 000 0000" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">Date of Birth</label>
                        <input type="date" className="w-full border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-accent" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">Driver&apos;s License #</label>
                        <div className="relative">
                          <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <input className="w-full border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-accent" placeholder="DL12345678" />
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => setStep(2)}
                      className="mt-6 w-full bg-accent hover:bg-accent-dark text-white py-3 rounded-xl font-bold text-sm transition-all hover:shadow-lg hover:shadow-accent/30"
                    >
                      Continue to Payment
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                  <div className="bg-white rounded-2xl border border-border p-6">
                    <h2 className="font-serif text-xl text-foreground mb-5 flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-accent" />
                      Payment Details
                    </h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">Card Number</label>
                        <input className="w-full border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-accent" placeholder="4242 4242 4242 4242" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-foreground mb-1">Expiry</label>
                          <input className="w-full border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-accent" placeholder="MM / YY" />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-foreground mb-1">CVV</label>
                          <input className="w-full border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-accent" placeholder="123" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">Name on Card</label>
                        <input className="w-full border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-accent" placeholder="JOHN DOE" />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-4 text-xs text-muted-foreground">
                      <Lock className="w-4 h-4 text-accent" />
                      Your payment info is encrypted and secure.
                    </div>
                    <Link
                      href="/cars/confirmation"
                      className="block mt-6 w-full bg-accent hover:bg-accent-dark text-white py-3 rounded-xl font-bold text-sm text-center transition-all hover:shadow-lg hover:shadow-accent/30"
                    >
                      Pay & Reserve Car
                    </Link>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Right: Summary */}
            <div>
              <div className="sticky top-24 bg-white border border-border rounded-2xl p-6">
                <h3 className="font-serif text-lg text-foreground mb-4">Booking Summary</h3>
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                    <Car className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">Toyota Camry</p>
                    <p className="text-xs text-muted-foreground">Sedan · 3 Days</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Base rate × 3 days</span>
                    <span className="font-semibold text-foreground">$135</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Full Insurance × 3</span>
                    <span className="font-semibold text-foreground">$45</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Taxes & fees</span>
                    <span className="font-semibold text-foreground">$22</span>
                  </div>
                </div>
                <div className="flex justify-between border-t border-border pt-3">
                  <span className="font-bold text-foreground">Total</span>
                  <span className="font-black text-foreground text-lg">$202</span>
                </div>
                <div className="mt-4 pt-3 border-t border-border">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Shield className="w-4 h-4 text-accent" />
                    Free cancellation up to 48 hours
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
