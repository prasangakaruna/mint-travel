"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ChevronRight,
  MapPin,
  Star,
  Calendar,
  Users,
  BedDouble,
  ShieldCheck,
  CheckCircle,
  Clock,
  CreditCard,
  Info,
} from "lucide-react";

const steps = [
  { num: 1, label: "Review" },
  { num: 2, label: "Payment" },
  { num: 3, label: "Confirmation" },
];

export default function CheckoutPage() {
  const [activeStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    specialRequests: "",
    arrivalTime: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <main className="min-h-screen bg-white">
      <Navbar solid />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-6">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-hotel-muted mb-6">
        <Link href="/hotels" className="hover:underline">Hotels</Link>
        <ChevronRight className="w-3 h-3" />
        <Link href="/hotels/royal-mint-hotel" className="hover:underline">The Savoy</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-hotel-text font-medium">Checkout</span>
      </nav>

      {/* Step Indicator */}
      <div className="flex items-center justify-center gap-0 mb-10">
        {steps.map((step, i) => (
          <div key={step.num} className="flex items-center">
            <div className="flex items-center gap-2">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                  activeStep >= step.num
                    ? "bg-hotel text-white"
                    : "bg-hotel-border text-hotel-muted"
                }`}
              >
                {activeStep > step.num ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  step.num
                )}
              </div>
              <span
                className={`text-sm font-semibold hidden sm:block ${
                  activeStep >= step.num ? "text-hotel-text" : "text-hotel-muted"
                }`}
              >
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`w-16 sm:w-24 h-0.5 mx-3 ${
                  activeStep > step.num ? "bg-hotel" : "bg-hotel-border"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Form */}
        <div className="lg:col-span-2 space-y-8">
          {/* Guest Details */}
          <div className="bg-white rounded-xl border border-hotel-border p-6 md:p-8">
            <h2 className="text-xl font-black text-hotel-text mb-1">Guest Details</h2>
            <p className="text-sm text-hotel-muted mb-6">Please enter the details of the primary guest.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-hotel-muted mb-1.5">
                  First Name *
                </label>
                <input
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  type="text"
                  required
                  className="w-full px-4 py-3 bg-hotel-bg border border-hotel-border rounded-lg text-sm text-hotel-text focus:ring-2 focus:ring-hotel/20 focus:border-hotel outline-none transition-all"
                  placeholder="John"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-hotel-muted mb-1.5">
                  Last Name *
                </label>
                <input
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  type="text"
                  required
                  className="w-full px-4 py-3 bg-hotel-bg border border-hotel-border rounded-lg text-sm text-hotel-text focus:ring-2 focus:ring-hotel/20 focus:border-hotel outline-none transition-all"
                  placeholder="Doe"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-hotel-muted mb-1.5">
                  Email Address *
                </label>
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  type="email"
                  required
                  className="w-full px-4 py-3 bg-hotel-bg border border-hotel-border rounded-lg text-sm text-hotel-text focus:ring-2 focus:ring-hotel/20 focus:border-hotel outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-hotel-muted mb-1.5">
                  Phone Number
                </label>
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  type="tel"
                  className="w-full px-4 py-3 bg-hotel-bg border border-hotel-border rounded-lg text-sm text-hotel-text focus:ring-2 focus:ring-hotel/20 focus:border-hotel outline-none transition-all"
                  placeholder="+44 20 1234 5678"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-hotel-muted mb-1.5">
                  Country / Region *
                </label>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-hotel-bg border border-hotel-border rounded-lg text-sm text-hotel-text focus:ring-2 focus:ring-hotel/20 focus:border-hotel outline-none transition-all appearance-none"
                >
                  <option value="">Select your country</option>
                  <option value="gb">United Kingdom</option>
                  <option value="us">United States</option>
                  <option value="au">Australia</option>
                  <option value="ca">Canada</option>
                  <option value="de">Germany</option>
                  <option value="fr">France</option>
                </select>
              </div>
            </div>
          </div>

          {/* Special Requests */}
          <div className="bg-white rounded-xl border border-hotel-border p-6 md:p-8">
            <h2 className="text-xl font-black text-hotel-text mb-1">Special Requests</h2>
            <p className="text-sm text-hotel-muted mb-6">
              Let us know if you have any special requirements. We&apos;ll do our best to accommodate them.
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-hotel-muted mb-1.5">
                  Estimated Arrival Time
                </label>
                <select
                  name="arrivalTime"
                  value={formData.arrivalTime}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-hotel-bg border border-hotel-border rounded-lg text-sm text-hotel-text focus:ring-2 focus:ring-hotel/20 focus:border-hotel outline-none transition-all appearance-none"
                >
                  <option value="">Select arrival time</option>
                  <option value="14:00">14:00 - 15:00</option>
                  <option value="15:00">15:00 - 16:00</option>
                  <option value="16:00">16:00 - 17:00</option>
                  <option value="17:00">17:00 - 18:00</option>
                  <option value="18:00">18:00 - 19:00</option>
                  <option value="19:00">19:00 - 20:00</option>
                  <option value="20:00">After 20:00</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-hotel-muted mb-1.5">
                  Special Requests
                </label>
                <textarea
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 bg-hotel-bg border border-hotel-border rounded-lg text-sm text-hotel-text focus:ring-2 focus:ring-hotel/20 focus:border-hotel outline-none transition-all resize-none"
                  placeholder="E.g., high floor, extra pillows, late checkout..."
                />
              </div>
            </div>
          </div>

          {/* Cancellation Policy */}
          <div className="bg-white rounded-xl border border-hotel-border p-6 md:p-8">
            <h2 className="text-xl font-black text-hotel-text mb-4">Cancellation Policy</h2>
            <div className="flex gap-4 items-start bg-hotel/5 rounded-lg p-4 border border-hotel/10">
              <Info className="w-5 h-5 text-hotel shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-hotel-text mb-1">Free cancellation until Oct 22, 2023</p>
                <p className="text-xs text-hotel-muted leading-relaxed">
                  Cancel before 11:59 PM (property local time) on Oct 22, 2023 for a full refund. After that,
                  you&apos;ll be charged for the first night. No-show fee equals the total booking amount.
                </p>
              </div>
            </div>
          </div>

          {/* Continue Button */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/hotels/royal-mint-hotel"
              className="text-sm font-semibold text-hotel hover:underline"
            >
              ← Back to hotel
            </Link>
            <Link
              href="/hotels/payment"
              className="w-full sm:w-auto bg-hotel text-white px-10 py-4 rounded-xl font-black text-base shadow-lg shadow-hotel/20 hover:scale-[1.02] active:scale-[0.98] transition-all text-center"
            >
              Continue to Payment
            </Link>
          </div>
        </div>

        {/* Right: Booking Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-4">
            <div className="bg-white rounded-xl shadow-xl shadow-hotel/5 border border-hotel/10 overflow-hidden">
              {/* Hotel Image */}
              <div className="relative h-44 overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80"
                  alt="The Savoy"
                  fill
                  className="object-cover"
                  sizes="400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4">
                  <div className="flex items-center gap-1 mb-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <h3 className="text-white font-bold text-lg">The Savoy</h3>
                  <div className="flex items-center gap-1 text-white/80 text-xs">
                    <MapPin className="w-3 h-3" />
                    Strand, London
                  </div>
                </div>
              </div>

              <div className="p-5 space-y-4">
                {/* Stay Details */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar className="w-4 h-4 text-hotel shrink-0" />
                    <div>
                      <span className="text-hotel-muted">Check-in:</span>{" "}
                      <span className="font-bold text-hotel-text">Oct 24, 2023</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar className="w-4 h-4 text-hotel shrink-0" />
                    <div>
                      <span className="text-hotel-muted">Check-out:</span>{" "}
                      <span className="font-bold text-hotel-text">Oct 27, 2023</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Clock className="w-4 h-4 text-hotel shrink-0" />
                    <span className="font-bold text-hotel-text">3 nights</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Users className="w-4 h-4 text-hotel shrink-0" />
                    <span className="font-bold text-hotel-text">2 Adults</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <BedDouble className="w-4 h-4 text-hotel shrink-0" />
                    <span className="font-bold text-hotel-text">Deluxe King Room</span>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="border-t border-hotel-border pt-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-hotel-muted">$495 × 3 nights</span>
                    <span className="font-bold text-hotel-text">$1,485</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-hotel-muted">Taxes & Fees</span>
                    <span className="font-bold text-hotel-text">$142</span>
                  </div>
                  <div className="flex justify-between text-lg font-black border-t border-hotel-border pt-3">
                    <span className="text-hotel-text">Total</span>
                    <span className="text-hotel">$1,627</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="bg-hotel/5 rounded-xl p-4 border border-hotel/20 flex gap-3 items-start">
              <ShieldCheck className="w-5 h-5 text-hotel shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-hotel-text">Secure Booking</p>
                <p className="text-xs text-hotel-muted">Your personal data is protected with 256-bit SSL encryption.</p>
              </div>
            </div>
            <div className="bg-hotel/5 rounded-xl p-4 border border-hotel/20 flex gap-3 items-start">
              <CreditCard className="w-5 h-5 text-hotel shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-hotel-text">No Hidden Charges</p>
                <p className="text-xs text-hotel-muted">The price you see is the price you pay. No surprises.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
      <Footer />
    </main>
  );
}
