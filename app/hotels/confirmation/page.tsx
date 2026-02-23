"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  CheckCircle,
  Star,
  MapPin,
  Calendar,
  Clock,
  Users,
  BedDouble,
  Printer,
  Mail,
  CalendarPlus,
  Download,
  Phone,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Copy,
} from "lucide-react";
import { useState } from "react";

const steps = [
  { num: 1, label: "Review" },
  { num: 2, label: "Payment" },
  { num: 3, label: "Confirmation" },
];

export default function ConfirmationPage() {
  const [copied, setCopied] = useState(false);
  const bookingRef = "MINT-2023-78542";

  const handleCopy = () => {
    navigator.clipboard.writeText(bookingRef);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-white">
      <Navbar solid />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-6">
      {/* Step Indicator */}
      <div className="flex items-center justify-center gap-0 mb-10">
        {steps.map((step, i) => (
          <div key={step.num} className="flex items-center">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm bg-hotel text-white">
                <CheckCircle className="w-5 h-5" />
              </div>
              <span className="text-sm font-semibold text-hotel-text hidden sm:block">
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className="w-16 sm:w-24 h-0.5 mx-3 bg-hotel" />
            )}
          </div>
        ))}
      </div>

      {/* Success Header */}
      <div className="text-center mb-12">
        <div className="w-20 h-20 rounded-full bg-hotel/10 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-hotel" />
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-hotel-text mb-2">
          Booking Confirmed!
        </h1>
        <p className="text-hotel-muted text-base md:text-lg max-w-lg mx-auto">
          Your reservation has been successfully processed. A confirmation email has been sent to{" "}
          <span className="font-bold text-hotel-text">john@example.com</span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Booking Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Booking Reference */}
          <div className="bg-white rounded-xl border border-hotel-border p-6 md:p-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-hotel-muted mb-1">
                  Booking Reference
                </p>
                <div className="flex items-center gap-3">
                  <span className="text-2xl md:text-3xl font-black text-hotel tracking-wider">
                    {bookingRef}
                  </span>
                  <button
                    onClick={handleCopy}
                    className="p-2 rounded-lg bg-hotel/10 text-hotel hover:bg-hotel/20 transition-colors"
                    title="Copy reference"
                  >
                    {copied ? (
                      <CheckCircle className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-1.5 bg-hotel/10 text-hotel px-4 py-2 rounded-full font-bold text-sm">
                <CheckCircle className="w-4 h-4" />
                Confirmed
              </div>
            </div>
          </div>

          {/* Hotel & Stay Details */}
          <div className="bg-white rounded-xl border border-hotel-border overflow-hidden">
            {/* Hotel Card */}
            <div className="flex flex-col sm:flex-row">
              <div className="relative w-full sm:w-56 h-48 sm:h-auto shrink-0 overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80"
                  alt="The Savoy"
                  fill
                  className="object-cover"
                  sizes="224px"
                />
              </div>
              <div className="p-6 flex-1">
                <div className="flex items-center gap-1 mb-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-xs font-bold text-hotel-muted ml-1">Luxury Collection</span>
                </div>
                <h2 className="text-xl font-black text-hotel-text mb-1">The Savoy</h2>
                <div className="flex items-center gap-1 text-hotel-muted text-sm mb-4">
                  <MapPin className="w-3.5 h-3.5 text-hotel" />
                  Strand, London WC2R 0EZ, United Kingdom
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 bg-hotel/10 text-hotel px-2.5 py-1 rounded text-sm font-bold">
                    <Star className="w-3.5 h-3.5 fill-hotel" />
                    9.2
                  </div>
                  <span className="text-sm text-hotel-muted">Superb • 2,481 reviews</span>
                </div>
              </div>
            </div>

            {/* Stay Details Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border-t border-hotel-border">
              <div className="p-4 border-r border-b md:border-b-0 border-hotel-border">
                <div className="flex items-center gap-2 text-hotel mb-2">
                  <Calendar className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-wider text-hotel-muted">Check-in</span>
                </div>
                <p className="text-sm font-bold text-hotel-text">Oct 24, 2023</p>
                <p className="text-xs text-hotel-muted mt-0.5">From 3:00 PM</p>
              </div>
              <div className="p-4 border-b md:border-b-0 md:border-r border-hotel-border">
                <div className="flex items-center gap-2 text-hotel mb-2">
                  <Calendar className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-wider text-hotel-muted">Check-out</span>
                </div>
                <p className="text-sm font-bold text-hotel-text">Oct 27, 2023</p>
                <p className="text-xs text-hotel-muted mt-0.5">Before 11:00 AM</p>
              </div>
              <div className="p-4 border-r border-hotel-border">
                <div className="flex items-center gap-2 text-hotel mb-2">
                  <Clock className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-wider text-hotel-muted">Duration</span>
                </div>
                <p className="text-sm font-bold text-hotel-text">3 Nights</p>
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2 text-hotel mb-2">
                  <Users className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-wider text-hotel-muted">Guests</span>
                </div>
                <p className="text-sm font-bold text-hotel-text">2 Adults</p>
              </div>
            </div>

            {/* Room Details */}
            <div className="border-t border-hotel-border p-6">
              <div className="flex items-center gap-3 mb-4">
                <BedDouble className="w-5 h-5 text-hotel" />
                <h3 className="text-base font-bold text-hotel-text">Deluxe King Room</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-hotel-bg rounded-full text-xs font-medium text-hotel-text">
                  <CheckCircle className="w-3 h-3 text-hotel" /> King Bed
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-hotel-bg rounded-full text-xs font-medium text-hotel-text">
                  <CheckCircle className="w-3 h-3 text-hotel" /> River View
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-hotel-bg rounded-full text-xs font-medium text-hotel-text">
                  <CheckCircle className="w-3 h-3 text-hotel" /> Free WiFi
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-hotel-bg rounded-full text-xs font-medium text-hotel-text">
                  <CheckCircle className="w-3 h-3 text-hotel" /> Breakfast Included
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-hotel-bg rounded-full text-xs font-medium text-hotel-text">
                  <CheckCircle className="w-3 h-3 text-hotel" /> Free Cancellation
                </span>
              </div>
            </div>
          </div>

          {/* Guest Information */}
          <div className="bg-white rounded-xl border border-hotel-border p-6 md:p-8">
            <h3 className="text-lg font-black text-hotel-text mb-4">Guest Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-hotel-muted mb-1">Primary Guest</p>
                <p className="text-sm font-bold text-hotel-text">John Doe</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-hotel-muted mb-1">Email</p>
                <p className="text-sm font-bold text-hotel-text">john@example.com</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-hotel-muted mb-1">Phone</p>
                <p className="text-sm font-bold text-hotel-text">+44 20 1234 5678</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-hotel-muted mb-1">Payment Method</p>
                <p className="text-sm font-bold text-hotel-text">Visa ending in 3456</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <button className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-hotel-border hover:border-hotel hover:bg-hotel/5 transition-all group">
              <Printer className="w-5 h-5 text-hotel-muted group-hover:text-hotel transition-colors" />
              <span className="text-xs font-bold text-hotel-text">Print</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-hotel-border hover:border-hotel hover:bg-hotel/5 transition-all group">
              <Mail className="w-5 h-5 text-hotel-muted group-hover:text-hotel transition-colors" />
              <span className="text-xs font-bold text-hotel-text">Email</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-hotel-border hover:border-hotel hover:bg-hotel/5 transition-all group">
              <CalendarPlus className="w-5 h-5 text-hotel-muted group-hover:text-hotel transition-colors" />
              <span className="text-xs font-bold text-hotel-text">Calendar</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-hotel-border hover:border-hotel hover:bg-hotel/5 transition-all group">
              <Download className="w-5 h-5 text-hotel-muted group-hover:text-hotel transition-colors" />
              <span className="text-xs font-bold text-hotel-text">Download</span>
            </button>
          </div>

          {/* Back to Hotels */}
          <div className="flex justify-center pt-4">
            <Link
              href="/hotels"
              className="flex items-center gap-2 bg-hotel text-white px-8 py-3.5 rounded-xl font-bold text-sm hover:bg-hotel-dark transition-all shadow-lg shadow-hotel/20"
            >
              <Sparkles className="w-4 h-4" />
              Continue Exploring Hotels
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right: Payment Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-4">
            {/* Payment Summary */}
            <div className="bg-white rounded-xl shadow-xl shadow-hotel/5 border border-hotel/10 p-6">
              <h3 className="text-lg font-black text-hotel-text mb-5">Payment Summary</h3>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-hotel-muted">Deluxe King Room</span>
                  <span className="font-bold text-hotel-text">$495/night</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-hotel-muted">$495 × 3 nights</span>
                  <span className="font-bold text-hotel-text">$1,485</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-hotel-muted">Taxes & Fees</span>
                  <span className="font-bold text-hotel-text">$142</span>
                </div>
              </div>

              <div className="flex justify-between text-xl font-black border-t border-hotel-border pt-4 mb-6">
                <span className="text-hotel-text">Total Paid</span>
                <span className="text-hotel">$1,627</span>
              </div>

              <div className="bg-hotel/5 rounded-lg p-4 flex gap-3 items-start">
                <CheckCircle className="w-5 h-5 text-hotel shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-hotel-text">Payment Successful</p>
                  <p className="text-xs text-hotel-muted">Charged to Visa ending in 3456</p>
                </div>
              </div>
            </div>

            {/* Need Help */}
            <div className="bg-white rounded-xl border border-hotel-border p-6">
              <h3 className="text-base font-bold text-hotel-text mb-3">Need Help?</h3>
              <p className="text-sm text-hotel-muted mb-4">
                Our support team is available 24/7 to assist you with your booking.
              </p>
              <div className="space-y-3">
                <a
                  href="tel:+442012345678"
                  className="flex items-center gap-3 text-sm text-hotel-text hover:text-hotel transition-colors"
                >
                  <div className="w-9 h-9 rounded-full bg-hotel/10 flex items-center justify-center">
                    <Phone className="w-4 h-4 text-hotel" />
                  </div>
                  <div>
                    <p className="font-bold">+44 20 1234 5678</p>
                    <p className="text-xs text-hotel-muted">24/7 Support</p>
                  </div>
                </a>
                <a
                  href="mailto:support@minthotels.com"
                  className="flex items-center gap-3 text-sm text-hotel-text hover:text-hotel transition-colors"
                >
                  <div className="w-9 h-9 rounded-full bg-hotel/10 flex items-center justify-center">
                    <Mail className="w-4 h-4 text-hotel" />
                  </div>
                  <div>
                    <p className="font-bold">support@minthotels.com</p>
                    <p className="text-xs text-hotel-muted">Usually replies within 1hr</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Trust Badge */}
            <div className="bg-hotel/5 rounded-xl p-4 border border-hotel/20 flex gap-3 items-start">
              <ShieldCheck className="w-5 h-5 text-hotel shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-hotel-text">MINT Guarantee</p>
                <p className="text-xs text-hotel-muted">Free cancellation until Oct 22, 2023. Best price guaranteed.</p>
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
